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
import { autoNotifyEnabled, describeRoutes, loadRecipient, notificationRoutes } from 'src/lib/notify';
import { guessCategory } from 'src/lib/ticket-category';
import {
  assetLabel,
  assetSummary,
  CATEGORY_WORDS,
  loadCompanyAssets,
  rankAssets,
  resolveAsset,
  searchTerms,
  type CompanyAsset,
} from 'src/mcp/assets';
import { callerName, type Caller } from 'src/mcp/identity';
import { ticketIdentityCheck, VERIFICATION_TOOLS, verificationHint } from 'src/mcp/verification';
import {
  ARTICLE_TYPE_LABELS,
  canRead,
  excerpt,
  findArticles,
  knownIssuesFor,
  scoreText,
} from 'src/mcp/knowledge';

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
      'Identifica a quien llama o escribe por su número de teléfono: su nombre, su empresa, sus tickets abiertos, los servicios y equipos que tiene contratados y los avisos de servicio que le afectan (incidencias generales en curso). Úsala al principio de la conversación.',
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
      const [open, assets] = await Promise.all([
        listRecords<Row>('tickets', {
          filter: `and(requesterId[eq]:"${caller.person.id}",status[in]:["NEW","ASSIGNED","IN_PROGRESS","WAITING_CUSTOMER","WAITING_THIRD_PARTY"])`,
          limit: 20,
        }),
        loadCompanyAssets(caller),
      ]);
      const issues = await knownIssuesFor(caller, assets);
      const shown = [...assets].sort((a, b) => Number(b.isCallerLine) - Number(a.isCallerLine)).slice(0, 8);
      const lines = [
        `Es ${callerName(caller) || 'un contacto sin nombre'}${
          caller.companyName ? `, de ${caller.companyName}` : ', sin empresa asociada'
        }. Tiene ${open.length} ticket(s) abierto(s)${
          open.length ? `: ${open.map((t) => `${t.reference} «${t.name}»`).join(', ')}` : ''
        }.`,
        assets.length
          ? `Servicios y equipos de su empresa (${assets.length}): ${shown.map(assetLabel).join('; ')}${
              assets.length > shown.length ? `; y ${assets.length - shown.length} más (usa buscar_activos)` : ''
            }.`
          : caller.companyId
            ? 'Su empresa no tiene activos registrados.'
            : '',
        ...issues.map(
          (i) => `AVISO DE SERVICIO EN CURSO «${i.name}»: ${String(i.content ?? '').slice(0, 400)}`,
        ),
        verificationHint(caller),
      ].filter(Boolean);
      return {
        text: lines.join('\n'),
        data: {
          identified: true,
          name: callerName(caller),
          company: caller.companyName ?? null,
          openTickets: open.map((t) => ({ reference: t.reference, subject: t.name, status: t.status })),
          assets: shown.map(assetSummary),
          totalAssets: assets.length,
          serviceNotices: issues.map((i) => ({ id: i.id, title: i.name })),
          canVerifyIdentity: !!verificationHint(caller),
        },
        contactExternalId: caller.person.id,
      };
    },
  },
  {
    name: 'buscar_activos',
    say: 'Miro qué tiene contratado.',
    description:
      'Busca entre los servicios y equipos (activos) de la empresa de quien llama el que corresponde al problema que describe: centralita, fibra, una línea móvil, un equipo… Devuelve los candidatos más probables con su id. Confirma con la persona cuál es antes de usarlo.',
    inputSchema: {
      type: 'object',
      properties: {
        descripcion: {
          type: 'string',
          description:
            'Lo que dice del equipo o servicio afectado, con sus palabras: «la centralita de la oficina de Logroño», «el móvil de Juan», «la fibra», un número de serie o de teléfono…',
        },
      },
      additionalProperties: false,
    },
    run: async (args, caller) => {
      if (!caller.person) return NOT_IDENTIFIED;
      if (!caller.companyId) {
        return { text: 'Este contacto no tiene empresa asociada, así que no hay activos que consultar.', data: { assets: [] } };
      }
      const assets = await loadCompanyAssets(caller);
      if (assets.length === 0) {
        return { text: 'Su empresa no tiene activos registrados. Abre el ticket sin activo y descríbelo bien.', data: { assets: [] } };
      }
      const description = String(args.descripcion ?? '').trim();
      const ranked = description ? rankAssets(assets, description) : [];
      const candidates = (ranked.length ? ranked.map((r) => r.item) : assets).slice(0, description ? 5 : 15);
      const header = !description
        ? `Activos de la empresa (${assets.length}):`
        : ranked.length
          ? ranked.length === 1 || ranked[0].score > ranked[1].score + 1
            ? 'Lo más probable es este activo (confírmalo con la persona):'
            : 'Puede ser alguno de estos (pregúntale cuál):'
          : `No encuentro ninguno que encaje con «${description}». Estos son los de su empresa:`;
      return {
        text: [header, ...candidates.map((c, i) => `${i + 1}. ${assetLabel(c)} [id ${c.id}]`)].join('\n'),
        data: { assets: candidates.map(assetSummary), total: assets.length },
      };
    },
  },
  {
    name: 'ficha_activo',
    say: 'Consulto la ficha de ese equipo.',
    description:
      'Datos de un activo de la empresa de quien llama: producto, sede, tickets abiertos sobre él, cómo se resolvieron sus incidencias anteriores, avisos de servicio y la documentación (manuales, procedimientos) que tiene. Úsala cuando ya sabes de qué activo se trata.',
    inputSchema: {
      type: 'object',
      properties: { activo_id: { type: 'string', description: 'El id que devolvió buscar_activos o identificar_usuario.' } },
      required: ['activo_id'],
      additionalProperties: false,
    },
    run: async (args, caller) => {
      if (!caller.person) return NOT_IDENTIFIED;
      const assets = await loadCompanyAssets(caller);
      const item = resolveAsset(assets, args.activo_id);
      if (!item) return { text: 'No encuentro ese activo entre los de su empresa. Usa buscar_activos.', isError: true };
      const { asset, product } = item;
      const productId = relationId(asset, 'product');
      const [open, solved, docs, issues] = await Promise.all([
        listRecords<Row>('tickets', {
          filter: `and(assetId[eq]:"${item.id}",status[in]:["NEW","ASSIGNED","IN_PROGRESS","WAITING_CUSTOMER","WAITING_THIRD_PARTY"])`,
          limit: 5,
        }),
        listRecords<Row>('tickets', {
          filter: `and(assetId[eq]:"${item.id}",status[in]:["RESOLVED","CLOSED"],resolution[is]:NOT_NULL)`,
          order_by: 'resolvedAt[DescNullsLast]',
          limit: 3,
        }),
        listRecords<Row>('kbArticles', {
          filter: `and(status[eq]:"PUBLISHED",visibility[eq]:"PUBLIC",${
            productId ? `or(assetId[eq]:"${item.id}",productId[eq]:"${productId}")` : `assetId[eq]:"${item.id}"`
          })`,
          limit: 15,
        }),
        knownIssuesFor(caller, assets),
      ]);
      const readable = docs.filter((d) => canRead(d, caller, assets));
      const notices = issues.filter(
        (i) => relationId(i, 'asset') === item.id || (productId && relationId(i, 'product') === productId),
      );
      const lines = [
        `ACTIVO: ${assetLabel(item)}`,
        product ? `Producto: ${product.name}${product.supplier ? ` (proveedor ${product.supplier})` : ''}${product.description ? `. ${String(product.description).slice(0, 300)}` : ''}` : '',
        asset.description ? `Descripción: ${String(asset.description).slice(0, 400)}` : '',
        asset.startDate ? `En servicio desde ${String(asset.startDate).slice(0, 10)}.` : '',
        ...notices.map((n) => `AVISO DE SERVICIO EN CURSO «${n.name}»: ${String(n.content ?? '').slice(0, 400)}`),
        open.length
          ? `Tickets abiertos sobre este activo: ${open.map((t) => `${t.reference} «${t.name}» (${STATUS_LABELS[t.status] ?? t.status})`).join('; ')}. Si es lo mismo, añade la información a ese ticket en vez de abrir otro.`
          : 'No tiene tickets abiertos.',
        ...solved.map(
          (t) => `INCIDENCIA ANTERIOR ${t.reference} «${t.name}» se resolvió así: ${String(t.resolution).slice(0, 500)}`,
        ),
        readable.length
          ? `Documentación disponible (léela con leer_articulo): ${readable
              .map((d) => `${ARTICLE_TYPE_LABELS[d.articleType] ?? 'ARTÍCULO'} «${d.name}» [id ${d.id}]`)
              .join('; ')}`
          : 'No tiene documentación propia.',
      ].filter(Boolean);
      return {
        text: lines.join('\n'),
        data: {
          asset: assetSummary(item),
          openTickets: open.map((t) => ({ reference: t.reference, subject: t.name, status: t.status })),
          documents: readable.map((d) => ({ id: d.id, title: d.name, type: d.articleType })),
        },
      };
    },
  },
  {
    name: 'buscar_soluciones',
    say: 'Déjeme buscar en la base de conocimiento.',
    description:
      'Busca cómo resolver el problema en la documentación de soporte (preguntas frecuentes, soluciones conocidas, manuales y procedimientos publicados) y en cómo se resolvieron incidencias parecidas en su empresa. Si ya sabes el activo afectado, pásalo para priorizar su documentación. Úsala antes de abrir un ticket.',
    inputSchema: {
      type: 'object',
      properties: {
        consulta: {
          type: 'string',
          description: 'El problema o la pregunta, con las palabras clave (p. ej. «centralita no recibe llamadas»).',
        },
        activo_id: { type: 'string', description: 'Opcional: id del activo afectado.' },
      },
      required: ['consulta'],
      additionalProperties: false,
    },
    run: async (args, caller) => {
      const query = String(args.consulta ?? '');
      const terms = searchTerms(query);
      if (terms.length === 0) return { text: 'Necesito alguna palabra clave para buscar.', isError: true };

      const assets = await loadCompanyAssets(caller);
      const focus = resolveAsset(assets, args.activo_id);
      const anyTerm = (fields: string[]) =>
        `or(${terms.flatMap((t) => fields.map((f) => `${f}[ilike]:"%${t}%"`)).join(',')})`;

      const [articles, solved] = await Promise.all([
        findArticles(caller, assets, query, focus),
        caller.companyId
          ? listRecords<Row>('tickets', {
              filter: `and(companyId[eq]:"${caller.companyId}",status[in]:["RESOLVED","CLOSED"],resolution[is]:NOT_NULL,${
                focus ? `or(assetId[eq]:"${focus.id}",${anyTerm(['name', 'description', 'resolution'])})` : anyTerm(['name', 'description', 'resolution'])
              })`,
              order_by: 'resolvedAt[DescNullsLast]',
              limit: 20,
            })
          : Promise.resolve([] as Row[]),
      ]);

      const topArticles = articles.slice(0, 3).map(({ article }) => article);
      const topTickets = solved
        .filter((t) => String(t.resolution ?? '').trim().length > 0)
        .map((t) => ({
          t,
          s: scoreText(terms, `${t.name} ${t.description} ${t.resolution}`) + (focus && relationId(t, 'asset') === focus.id ? 3 : 0),
        }))
        .filter(({ s }) => s > 0)
        .sort((x, y) => y.s - x.s)
        .slice(0, 2)
        .map(({ t }) => t);

      for (const a of topArticles) {
        await updateRecord('kbArticles', a.id, { useCount: (Number(a.useCount) || 0) + 1 }).catch(() => undefined);
      }

      if (topArticles.length === 0 && topTickets.length === 0) {
        return {
          text: 'No hay nada en la documentación sobre esto. Si no puedes resolverlo con preguntas básicas, ofrece abrir un ticket.',
          data: { articles: [], tickets: [] },
        };
      }
      const parts = [
        ...topArticles.map(
          (a) =>
            `${ARTICLE_TYPE_LABELS[a.articleType] ?? 'ARTÍCULO'} «${a.name}» [id ${a.id}]: ${excerpt(a.content, terms, a.articleType === 'MANUAL' ? 1500 : 1200)}`,
        ),
        ...topTickets.map(
          (t) => `CASO RESUELTO ${t.reference} «${t.name}»: ${String(t.resolution ?? '').slice(0, 800)}`,
        ),
      ];
      return {
        text: parts.join('\n\n'),
        data: {
          articles: topArticles.map((a) => ({ id: a.id, title: a.name, type: a.articleType })),
          tickets: topTickets.map((t) => ({ reference: t.reference, subject: t.name })),
        },
      };
    },
  },
  {
    name: 'leer_articulo',
    say: 'Lo consulto en el manual.',
    description:
      'Lee un manual, procedimiento o artículo de la documentación por su id. Con «apartado» devuelve solo las partes que hablan de eso (útil en manuales largos). Úsala para guiar paso a paso.',
    inputSchema: {
      type: 'object',
      properties: {
        articulo_id: { type: 'string' },
        apartado: { type: 'string', description: 'Opcional: de qué parte se trata (p. ej. «desvío de llamadas», «reiniciar»).' },
      },
      required: ['articulo_id'],
      additionalProperties: false,
    },
    run: async (args, caller) => {
      const id = String(args.articulo_id ?? '').trim();
      if (!/^[0-9a-f-]{36}$/i.test(id)) return { text: 'Ese id de artículo no es válido.', isError: true };
      const [article] = await listRecords<Row>('kbArticles', { filter: `id[eq]:"${id}"`, limit: 1 });
      const assets = article ? await loadCompanyAssets(caller) : [];
      if (!article || !canRead(article, caller, assets)) {
        return { text: 'No tengo acceso a ese artículo.', isError: true };
      }
      const section = String(args.apartado ?? '').trim();
      const content = section
        ? excerpt(article.content, searchTerms(section), 3000)
        : String(article.content ?? '').slice(0, 4000);
      await updateRecord('kbArticles', article.id, { useCount: (Number(article.useCount) || 0) + 1 }).catch(() => undefined);
      return {
        text: `${ARTICLE_TYPE_LABELS[article.articleType] ?? 'ARTÍCULO'} «${article.name}»:\n${content}${
          !section && String(article.content ?? '').length > 4000 ? '\n[… sigue; pide un apartado concreto]' : ''
        }`,
        data: { id: article.id, title: article.name, type: article.articleType },
      };
    },
  },
  {
    name: 'crear_ticket',
    say: 'Perfecto, le abro el ticket ahora mismo.',
    description:
      'Abre un ticket de soporte, enlazado al activo afectado si se sabe. Si identificar_usuario dice que tiene AuthPoint, antes verifica su identidad (verificar_identidad_push): sin eso no se abre. Antes confirma con la persona el asunto y la descripción, e incluye en la descripción lo que ya habéis probado. Devuelve la referencia, que debes decirle.',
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
        categoria: {
          type: 'string',
          description:
            'Opcional: área del problema (p. ej. Conectividad, Telefonía, Correo y Microsoft 365, Seguridad, Puesto de trabajo, TPV). Si no la pones, se deduce del activo y de la descripción.',
        },
        nombre_contacto: { type: 'string', description: 'Solo si no está identificado: nombre de quien llama.' },
        empresa_contacto: { type: 'string', description: 'Solo si no está identificado: su empresa.' },
        email_contacto: { type: 'string', description: 'Solo si no está identificado: un correo para avisarle.' },
        activo_id: {
          type: 'string',
          description: 'Id del activo afectado (de buscar_activos), si la persona ha confirmado cuál es.',
        },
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

      // Quien tiene AuthPoint tiene que haber verificado su identidad antes.
      const identity = await ticketIdentityCheck(caller);
      if (!identity.allowed) {
        return {
          text: 'TICKET NO ABIERTO: antes hay que verificar su identidad. Usa verificar_identidad_push y, si queda pendiente, estado_verificacion. Cuando devuelva verified: true, vuelve a llamar a crear_ticket con los mismos datos. Si no se puede verificar, no abras el ticket.',
          data: { created: false, status: 'IDENTITY_NOT_VERIFIED' },
          isError: false,
        };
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

      let asset: CompanyAsset | undefined;
      if (args.activo_id && caller.companyId) {
        asset = resolveAsset(await loadCompanyAssets(caller), args.activo_id);
        if (!asset) notes.push(`El cliente indicó el activo «${args.activo_id}», que no se encontró entre los de su empresa.`);
      }

      // Categoría: la que diga el agente o la que se deduzca del activo y del texto.
      // Con ella se calcula el SLA y la tarea llega a los técnicos de la categoría.
      const categories = await listRecords<Row & { id: string }>('ticketCategories', { limit: 100 });
      const category = guessCategory(categories, {
        explicit: args.categoria,
        text: `${subject} ${description}`,
        asset: asset
          ? [asset.asset.name, asset.asset.alias, asset.product?.name, CATEGORY_WORDS[asset.product?.category] ?? ''].join(' ')
          : undefined,
      });

      const ticket = await createRecord<Row>('tickets', {
        name: subject,
        description: [description, ...notes, identity.note].filter(Boolean).join('\n\n'),
        ticketType: ['INCIDENT', 'REQUEST', 'QUESTION'].includes(args.tipo) ? args.tipo : 'INCIDENT',
        urgency: URGENCY.includes(args.urgencia) ? args.urgencia : 'MEDIUM',
        impact: IMPACT.includes(args.impacto) ? args.impacto : 'LOW',
        channel: caller.channel,
        requesterId: requesterId ?? null,
        companyId: caller.companyId ?? null,
        assetId: asset?.id ?? null,
        categoryId: category?.id ?? null,
      });

      // La referencia la pone la automatización al crear; se espera un instante.
      let reference = ticket?.reference as string | undefined;
      for (let attempt = 0; !reference && attempt < 6; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        reference = (await getRecord<Row>('tickets', ticket.id))?.reference;
      }

      // Si los avisos automáticos están activos, la confirmación con la referencia
      // ya va de camino: el agente no tiene que mandarla otra vez.
      const notice =
        autoNotifyEnabled() && requesterId
          ? describeRoutes(
              notificationRoutes({
                ...(await loadRecipient(requesterId, caller.companyId ?? undefined)),
                ticketChannel: caller.channel,
              }),
            )
          : undefined;

      return {
        text: reference
          ? `Ticket ${reference} abierto${asset ? ` sobre ${assetLabel(asset)}` : ''}${
              category?.name ? ` (área: ${category.name})` : ''
            }. Dile la referencia (${reference}) y que un técnico lo revisará; le avisaremos de las novedades.${
              notice
                ? ` Ya se le está enviando la confirmación con la referencia ${notice}: díselo, y si te pide que se la mandes, no la envíes de nuevo, dile que le llegará en unos segundos.`
                : ''
            }`
          : 'Ticket abierto. La referencia aún se está generando: dile que la recibirá en el aviso de confirmación.',
        data: { reference: reference ?? null, id: ticket?.id, assetId: asset?.id ?? null },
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
  ...VERIFICATION_TOOLS,
];
