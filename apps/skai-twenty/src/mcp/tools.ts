import { addHours } from 'src/lib/tickets';
import {
  PRIORITY_LABELS,
  parseReference,
  STATUS_LABELS,
} from 'src/lib/tickets';
import {
  createRecord,
  filterText,
  getRecord,
  listRecords,
  relationId,
  updateRecord,
} from 'src/lib/twenty';
import { callerName, type Caller } from 'src/mcp/identity';

type Row = Record<string, any>;

export type ToolResult = {
  text: string;
  data?: Record<string, unknown>;
  isError?: boolean;
  contactExternalId?: string;
};

export type ToolDefinition = {
  name: string;
  description: string;
  say: string;
  inputSchema: Record<string, unknown>;
  run: (args: Record<string, any>, caller: Caller) => Promise<ToolResult>;
};

const NOT_IDENTIFIED: ToolResult = {
  text: 'No encuentro a esta persona en el CRM por su número de teléfono. Para consultar tickets tiene que llamar o escribir desde el número que tiene registrado. Sí puedes abrirle un ticket nuevo con crear_ticket.',
  isError: true,
};

const ticketLine = (t: Row) =>
  `${t.reference ?? '(sin referencia)'} · «${t.name ?? ''}» · ${STATUS_LABELS[t.status] ?? t.status} · prioridad ${
    PRIORITY_LABELS[t.priority] ?? t.priority ?? ''
  } · abierto el ${String(t.createdAt ?? '').slice(0, 10)}`;

const canSee = (ticket: Row, caller: Caller) => {
  if (!caller.person) return false;
  if (relationId(ticket, 'requester') === caller.person.id) return true;
  const companyId = relationId(ticket, 'company');
  return !!companyId && companyId === caller.companyId;
};

const findTicket = async (reference: string | undefined, caller: Caller) => {
  const number = parseReference(reference);
  if (!number) return { error: 'Dime la referencia del ticket (por ejemplo TCK-000123).' };
  const [ticket] = await listRecords<Row>('tickets', {
    filter: `number[eq]:${number}`,
    limit: 1,
    depth: 1,
  });
  // Mismo mensaje si no existe o si es de otra empresa: no se revela nada.
  if (!ticket || !canSee(ticket, caller)) {
    return { error: `No encuentro ningún ticket ${reference} asociado a este número.` };
  }
  return { ticket };
};

const words = (text: string) =>
  Array.from(
    new Set(
      filterText(text)
        .toLowerCase()
        .split(/\s+/)
        .filter((w) => w.length > 3)
        .slice(0, 6),
    ),
  );

// Twenty separa prefijo y número; para España (+34) se guarda como el resto del CRM.
const splitPhone = (e164: string) =>
  e164.startsWith('+34') && e164.length === 12
    ? { primaryPhoneNumber: e164.slice(3), primaryPhoneCallingCode: '+34', primaryPhoneCountryCode: 'ES' }
    : { primaryPhoneNumber: e164, primaryPhoneCallingCode: '' };

const URGENCY = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
const IMPACT = ['LOW', 'MEDIUM', 'HIGH'];

export const TOOLS: ToolDefinition[] = [
  {
    name: 'identificar_usuario',
    say: 'Un momento, compruebo sus datos.',
    description:
      'Identifica a quien llama o escribe por su número de teléfono y dice su nombre, su empresa y cuántos tickets abiertos tiene. Úsala al principio de la conversación.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    run: async (_args, caller) => {
      if (!caller.person) {
        return {
          text: caller.phone
            ? `El número ${caller.phone} no está en el CRM. Trátale como cliente nuevo: pregúntale nombre y empresa si va a abrir un ticket.`
            : 'No llega el número de teléfono de quien escribe (por ejemplo, en el chat web). No puedes consultar sus tickets; sí abrir uno nuevo.',
          data: { identified: false },
        };
      }
      const open = await listRecords<Row>('tickets', {
        filter: `and(requesterId[eq]:"${caller.person.id}",status[in]:["NEW","ASSIGNED","IN_PROGRESS","WAITING_CUSTOMER","WAITING_THIRD_PARTY"])`,
        limit: 20,
      });
      return {
        text: `Es ${callerName(caller) || 'un contacto sin nombre'}${
          caller.companyName ? `, de ${caller.companyName}` : ''
        }. Tiene ${open.length} ticket(s) abierto(s)${
          open.length ? `: ${open.map((t) => t.reference).join(', ')}` : ''
        }.`,
        data: {
          identified: true,
          name: callerName(caller),
          company: caller.companyName ?? null,
          openTickets: open.map((t) => ({ reference: t.reference, subject: t.name, status: t.status })),
        },
        contactExternalId: caller.person.id,
      };
    },
  },
  {
    name: 'buscar_soluciones',
    say: 'Déjeme buscar en la base de conocimiento.',
    description:
      'Busca en la base de conocimiento (preguntas frecuentes y procedimientos publicados) y en cómo se resolvieron incidencias parecidas de la empresa de quien llama. Úsala antes de abrir un ticket para intentar resolver la duda.',
    inputSchema: {
      type: 'object',
      properties: {
        consulta: {
          type: 'string',
          description: 'El problema o la pregunta, con las palabras clave (p. ej. «centralita no recibe llamadas»).',
        },
      },
      required: ['consulta'],
      additionalProperties: false,
    },
    run: async (args, caller) => {
      const terms = words(String(args.consulta ?? ''));
      if (terms.length === 0) return { text: 'Necesito alguna palabra clave para buscar.', isError: true };

      const scope = caller.companyId
        ? `or(companyId[is]:NULL,companyId[eq]:"${caller.companyId}")`
        : 'companyId[is]:NULL';
      const anyTerm = (fields: string[]) =>
        `or(${terms.flatMap((t) => fields.map((f) => `${f}[ilike]:"%${t}%"`)).join(',')})`;

      const articles = await listRecords<Row>('kbArticles', {
        filter: `and(status[eq]:"PUBLISHED",visibility[eq]:"PUBLIC",${scope},${anyTerm(['name', 'content', 'keywords'])})`,
        limit: 25,
      });
      const solved = caller.companyId
        ? await listRecords<Row>('tickets', {
            filter: `and(companyId[eq]:"${caller.companyId}",status[in]:["RESOLVED","CLOSED"],resolution[is]:NOT_NULL,${anyTerm(['name', 'description', 'resolution'])})`,
            order_by: 'resolvedAt[DescNullsLast]',
            limit: 15,
          })
        : [];

      const score = (text: string) => terms.filter((t) => text.toLowerCase().includes(t)).length;
      const topArticles = articles
        .map((a) => ({ a, s: score(`${a.name} ${a.keywords} ${a.content}`) }))
        .sort((x, y) => y.s - x.s)
        .slice(0, 3);
      const topTickets = solved
        .filter((t) => (t.resolution ?? '').trim().length > 0)
        .map((t) => ({ t, s: score(`${t.name} ${t.description} ${t.resolution}`) }))
        .sort((x, y) => y.s - x.s)
        .slice(0, 2);

      for (const { a } of topArticles) {
        await updateRecord('kbArticles', a.id, { useCount: (Number(a.useCount) || 0) + 1 }).catch(() => undefined);
      }

      if (topArticles.length === 0 && topTickets.length === 0) {
        return {
          text: 'No hay nada en la base de conocimiento sobre esto. Si no puedes resolverlo con preguntas básicas, ofrece abrir un ticket.',
          data: { articles: [], tickets: [] },
        };
      }
      const parts = [
        ...topArticles.map(({ a }) => `ARTÍCULO «${a.name}»: ${String(a.content ?? '').slice(0, 1200)}`),
        ...topTickets.map(
          ({ t }) => `CASO RESUELTO ${t.reference} «${t.name}»: ${String(t.resolution ?? '').slice(0, 800)}`,
        ),
      ];
      return {
        text: parts.join('\n\n'),
        data: {
          articles: topArticles.map(({ a }) => ({ id: a.id, title: a.name })),
          tickets: topTickets.map(({ t }) => ({ reference: t.reference, subject: t.name })),
        },
      };
    },
  },
  {
    name: 'crear_ticket',
    say: 'Perfecto, le abro el ticket ahora mismo.',
    description:
      'Abre un ticket de soporte. Antes confirma con la persona el asunto y la descripción. Devuelve la referencia, que debes decirle.',
    inputSchema: {
      type: 'object',
      properties: {
        asunto: { type: 'string', description: 'Resumen corto (máx. 120 caracteres).' },
        descripcion: {
          type: 'string',
          description: 'Qué pasa, desde cuándo, a quién afecta y qué se ha probado.',
        },
        tipo: { type: 'string', enum: ['INCIDENT', 'REQUEST', 'QUESTION'], description: 'INCIDENT: algo no funciona. REQUEST: pide algo nuevo o un cambio. QUESTION: duda.' },
        urgencia: { type: 'string', enum: URGENCY, description: 'Cuánta prisa le corre. CRITICAL solo si no puede trabajar.' },
        impacto: { type: 'string', enum: IMPACT, description: 'LOW: una persona. MEDIUM: varias. HIGH: toda la empresa o servicio caído.' },
        nombre_contacto: { type: 'string', description: 'Solo si no está identificado: nombre de quien llama.' },
        empresa_contacto: { type: 'string', description: 'Solo si no está identificado: su empresa.' },
        email_contacto: { type: 'string', description: 'Solo si no está identificado: un correo para avisarle.' },
      },
      required: ['asunto', 'descripcion'],
      additionalProperties: false,
    },
    run: async (args, caller) => {
      const subject = String(args.asunto ?? '').trim().slice(0, 120);
      const description = String(args.descripcion ?? '').trim();
      if (!subject || !description) {
        return { text: 'Faltan el asunto o la descripción del problema.', isError: true };
      }

      let requesterId = caller.person?.id;
      const notes: string[] = [];
      if (!requesterId) {
        const name = String(args.nombre_contacto ?? '').trim();
        if (caller.phone && name) {
          const [firstName, ...rest] = name.split(/\s+/);
          const person = await createRecord<Row>('people', {
            name: { firstName, lastName: rest.join(' ') },
            phones: splitPhone(caller.phone),
            ...(args.email_contacto ? { emails: { primaryEmail: String(args.email_contacto) } } : {}),
          });
          requesterId = person?.id;
        }
        notes.push(
          `Contacto no identificado. Teléfono: ${caller.phone ?? 'desconocido'}. Nombre: ${
            args.nombre_contacto ?? '-'
          }. Empresa: ${args.empresa_contacto ?? '-'}. Correo: ${args.email_contacto ?? '-'}.`,
        );
      }

      const ticket = await createRecord<Row>('tickets', {
        name: subject,
        description: [description, ...notes].join('\n\n'),
        ticketType: ['INCIDENT', 'REQUEST', 'QUESTION'].includes(args.tipo) ? args.tipo : 'INCIDENT',
        urgency: URGENCY.includes(args.urgencia) ? args.urgencia : 'MEDIUM',
        impact: IMPACT.includes(args.impacto) ? args.impacto : 'LOW',
        channel: caller.channel,
        requesterId: requesterId ?? null,
        companyId: caller.companyId ?? null,
      });

      // La referencia la pone la automatización al crear; se espera un instante.
      let reference = ticket?.reference as string | undefined;
      for (let attempt = 0; !reference && attempt < 6; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        reference = (await getRecord<Row>('tickets', ticket.id))?.reference;
      }

      return {
        text: reference
          ? `Ticket ${reference} abierto. Dile la referencia (${reference}) y que un técnico lo revisará; le avisaremos de las novedades.`
          : 'Ticket abierto. La referencia aún se está generando: dile que la recibirá en el aviso de confirmación.',
        data: { reference: reference ?? null, id: ticket?.id },
        contactExternalId: requesterId,
      };
    },
  },
  {
    name: 'mis_tickets',
    say: 'Consulto sus tickets.',
    description:
      'Lista los tickets de quien llama (o de toda su empresa) con su estado. Por defecto solo los abiertos.',
    inputSchema: {
      type: 'object',
      properties: {
        ambito: { type: 'string', enum: ['mios', 'empresa'], description: 'mios (por defecto) o empresa.' },
        incluir_cerrados: { type: 'boolean', description: 'true para incluir resueltos y cerrados de los últimos 90 días.' },
      },
      additionalProperties: false,
    },
    run: async (args, caller) => {
      if (!caller.person) return NOT_IDENTIFIED;
      const who =
        args.ambito === 'empresa' && caller.companyId
          ? `companyId[eq]:"${caller.companyId}"`
          : `requesterId[eq]:"${caller.person.id}"`;
      const since = addHours(new Date(), -24 * 90).toISOString();
      const status = args.incluir_cerrados
        ? `or(status[in]:["NEW","ASSIGNED","IN_PROGRESS","WAITING_CUSTOMER","WAITING_THIRD_PARTY"],updatedAt[gte]:"${since}")`
        : 'status[in]:["NEW","ASSIGNED","IN_PROGRESS","WAITING_CUSTOMER","WAITING_THIRD_PARTY"]';
      const tickets = await listRecords<Row>('tickets', {
        filter: `and(${who},${status})`,
        order_by: 'createdAt[DescNullsLast]',
        limit: 10,
      });
      if (tickets.length === 0) return { text: 'No tiene tickets en ese criterio.', data: { tickets: [] } };
      return {
        text: tickets.map(ticketLine).join('\n'),
        data: { tickets: tickets.map((t) => ({ reference: t.reference, subject: t.name, status: t.status })) },
      };
    },
  },
  {
    name: 'estado_ticket',
    say: 'Miro cómo va ese ticket.',
    description:
      'Da el estado de un ticket por su referencia: quién lo lleva, últimas respuestas al cliente y, si está resuelto, cómo se solucionó.',
    inputSchema: {
      type: 'object',
      properties: { referencia: { type: 'string', description: 'Referencia del ticket, p. ej. TCK-000123 o 123.' } },
      required: ['referencia'],
      additionalProperties: false,
    },
    run: async (args, caller) => {
      if (!caller.person) return NOT_IDENTIFIED;
      const { ticket, error } = await findTicket(args.referencia, caller);
      if (!ticket) return { text: error!, isError: true };
      const followups = await listRecords<Row>('ticketFollowups', {
        filter: `and(ticketId[eq]:"${ticket.id}",kind[in]:["PUBLIC_REPLY","SOLUTION","CUSTOMER_MESSAGE"])`,
        order_by: 'createdAt[DescNullsLast]',
        limit: 4,
      });
      const assignee = ticket.assignee?.name?.firstName;
      const lines = [
        ticketLine(ticket),
        assignee ? `Lo lleva ${assignee}.` : 'Aún no tiene técnico asignado.',
        ...followups
          .reverse()
          .map(
            (f) =>
              `${String(f.createdAt).slice(0, 16).replace('T', ' ')} ${
                f.kind === 'CUSTOMER_MESSAGE' ? 'Cliente' : 'Soporte'
              }: ${String(f.body ?? '').slice(0, 400)}`,
          ),
        ticket.resolution ? `SOLUCIÓN: ${String(ticket.resolution).slice(0, 1200)}` : '',
      ].filter(Boolean);
      return {
        text: lines.join('\n'),
        data: {
          reference: ticket.reference,
          status: ticket.status,
          resolution: ticket.resolution ?? null,
          assignee: assignee ?? null,
        },
      };
    },
  },
  {
    name: 'anadir_comentario',
    say: 'Lo añado al ticket.',
    description:
      'Añade al ticket lo que dice la persona (información nueva, que sigue fallando, que ya funciona…). Si estaba resuelto o esperando su respuesta, vuelve a «en curso».',
    inputSchema: {
      type: 'object',
      properties: {
        referencia: { type: 'string' },
        mensaje: { type: 'string', description: 'Lo que hay que añadir, con sus palabras.' },
      },
      required: ['referencia', 'mensaje'],
      additionalProperties: false,
    },
    run: async (args, caller) => {
      if (!caller.person) return NOT_IDENTIFIED;
      const { ticket, error } = await findTicket(args.referencia, caller);
      if (!ticket) return { text: error!, isError: true };
      const body = String(args.mensaje ?? '').trim();
      if (!body) return { text: 'Falta el mensaje.', isError: true };
      await createRecord('ticketFollowups', {
        name: `Mensaje de ${callerName(caller) || 'cliente'} por SKAI`,
        body,
        kind: 'CUSTOMER_MESSAGE',
        source: 'SKAI',
        ticketId: ticket.id,
      });
      return { text: `Añadido al ticket ${ticket.reference}. El técnico lo verá.`, data: { reference: ticket.reference } };
    },
  },
  {
    name: 'valorar_ticket',
    say: 'Gracias, lo anoto.',
    description:
      'Registra la valoración (1 a 5) de un ticket resuelto. Si la persona confirma que funciona, el ticket se cierra.',
    inputSchema: {
      type: 'object',
      properties: {
        referencia: { type: 'string' },
        puntuacion: { type: 'integer', minimum: 1, maximum: 5 },
        comentario: { type: 'string' },
        confirma_solucion: { type: 'boolean', description: 'true si dice que ya funciona.' },
      },
      required: ['referencia', 'puntuacion'],
      additionalProperties: false,
    },
    run: async (args, caller) => {
      if (!caller.person) return NOT_IDENTIFIED;
      const { ticket, error } = await findTicket(args.referencia, caller);
      if (!ticket) return { text: error!, isError: true };
      const score = Math.min(5, Math.max(1, Math.round(Number(args.puntuacion) || 0)));
      const close = args.confirma_solucion !== false && ticket.status === 'RESOLVED';
      await updateRecord('tickets', ticket.id, {
        satisfaction: score,
        satisfactionComment: String(args.comentario ?? '').slice(0, 1000),
        ...(close ? { status: 'CLOSED' } : {}),
      });
      return {
        text: `Valoración ${score}/5 guardada${close ? ' y ticket cerrado' : ''}.`,
        data: { reference: ticket.reference, closed: close },
      };
    },
  },
];
