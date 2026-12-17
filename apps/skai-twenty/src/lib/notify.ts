import { isEmail, mobileE164 } from 'src/lib/phone';
import { createRecord, getRecord, relationId } from 'src/lib/twenty';

type Purpose = 'TICKET_CREATED' | 'TICKET_REPLY' | 'TICKET_RESOLVED';
type Row = Record<string, any>;
type Channel = 'WHATSAPP' | 'EMAIL';
type Preference = 'AUTO' | 'WHATSAPP' | 'EMAIL' | 'BOTH';

export type NotificationRoute = { channel: Channel; destination: string };

// Los avisos automáticos solo salen si la app tiene SKAI_AUTO_NOTIFY=true y el
// ticket tiene «Avisar al solicitante» activo. Si no, no se crea nada.
export const autoNotifyEnabled = () =>
  (process.env.SKAI_AUTO_NOTIFY ?? '').toLowerCase() === 'true';

const defaultChannel = (): Channel =>
  (process.env.SKAI_DEFAULT_CHANNEL || '').toUpperCase() === 'EMAIL' ? 'EMAIL' : 'WHATSAPP';

const preferenceOf = (value: unknown): Preference =>
  value === 'WHATSAPP' || value === 'EMAIL' || value === 'BOTH' ? value : 'AUTO';

// Decide por dónde se avisa al contacto:
//  1. «Canal de avisos» del contacto; si está en Automático, el de su empresa.
//  2. Automático: si el ticket entró por correo, por correo; si no, WhatsApp al
//     móvil (un fijo no tiene WhatsApp) y, si no hay móvil, correo.
//  3. Si el canal elegido no tiene destino (WhatsApp sin móvil, correo sin
//     dirección) se usa el otro, para que el aviso llegue.
// Devuelve una ruta, dos (WhatsApp y correo) o ninguna si no hay ni móvil ni correo.
export const notificationRoutes = (args: {
  person?: Row;
  company?: Row;
  ticketChannel?: string;
}): NotificationRoute[] => {
  const { person, company, ticketChannel } = args;
  const mobile = mobileE164(person?.phones);
  const rawEmail = person?.emails?.primaryEmail;
  const email = isEmail(rawEmail) ? String(rawEmail).trim() : undefined;
  const routes: Record<Channel, NotificationRoute | undefined> = {
    WHATSAPP: mobile ? { channel: 'WHATSAPP', destination: mobile } : undefined,
    EMAIL: email ? { channel: 'EMAIL', destination: email } : undefined,
  };

  let preference = preferenceOf(person?.notifyChannel);
  if (preference === 'AUTO') preference = preferenceOf(company?.notifyChannel);

  if (preference === 'BOTH') {
    return [routes.WHATSAPP, routes.EMAIL].filter((r): r is NotificationRoute => !!r);
  }
  const first: Channel =
    preference !== 'AUTO' ? preference : ticketChannel === 'EMAIL' ? 'EMAIL' : defaultChannel();
  const other: Channel = first === 'EMAIL' ? 'WHATSAPP' : 'EMAIL';
  const route = routes[first] ?? routes[other];
  return route ? [route] : [];
};

export const loadRecipient = async (personId?: string, companyId?: string) => {
  const person = personId ? await getRecord<Row>('people', personId) : undefined;
  const company = await getRecord<Row>('companies', companyId ?? relationId(person, 'company'));
  return { person, company };
};

const LABEL: Record<Channel, string> = { WHATSAPP: 'por WhatsApp', EMAIL: 'por correo' };
export const describeRoutes = (routes: NotificationRoute[]) =>
  routes.length ? routes.map((r) => LABEL[r.channel]).join(' y ') : undefined;

export const queueTicketNotification = async (args: {
  ticket: Record<string, any>;
  purpose: Purpose;
  subject: string;
  body: string;
}) => {
  const { ticket } = args;
  const requesterId = ticket.requesterId ?? ticket.requester?.id;
  if (!autoNotifyEnabled() || ticket.notifyRequester === false || !requesterId) {
    return undefined;
  }
  const { person, company } = await loadRecipient(requesterId, ticket.companyId ?? undefined);
  const routes = notificationRoutes({ person, company, ticketChannel: ticket.channel });
  const base = {
    name: args.subject.slice(0, 200),
    body: args.body,
    purpose: args.purpose,
    personId: requesterId,
    companyId: ticket.companyId ?? company?.id ?? null,
    ticketId: ticket.id,
  };

  // Sin móvil ni correo: queda constancia del aviso que no se pudo mandar.
  if (routes.length === 0) {
    return [
      await createRecord('skaiMessages', {
        ...base,
        channel: defaultChannel(),
        status: 'FAILED',
        errorMessage:
          'El contacto no tiene móvil ni correo: añade uno en su ficha y reenvía el aviso poniéndolo en «Enviar».',
      }),
    ];
  }

  const created = [];
  for (const route of routes) {
    created.push(
      await createRecord('skaiMessages', {
        ...base,
        channel: route.channel,
        destination: route.destination,
        status: 'SEND',
      }),
    );
  }
  return created;
};
