import { createRecord } from 'src/lib/twenty';

type Purpose = 'TICKET_CREATED' | 'TICKET_REPLY' | 'TICKET_RESOLVED';

// Los avisos automáticos solo salen si la app tiene SKAI_AUTO_NOTIFY=true y el
// ticket tiene «Avisar al solicitante» activo. Si no, no se crea nada.
export const autoNotifyEnabled = () =>
  (process.env.SKAI_AUTO_NOTIFY ?? '').toLowerCase() === 'true';

export const notificationChannel = (ticketChannel?: string): 'WHATSAPP' | 'EMAIL' | 'VOICE' => {
  if (ticketChannel === 'EMAIL') return 'EMAIL';
  const fallback = (process.env.SKAI_DEFAULT_CHANNEL || 'WHATSAPP').toUpperCase();
  return (['WHATSAPP', 'EMAIL', 'VOICE'].includes(fallback) ? fallback : 'WHATSAPP') as 'WHATSAPP' | 'EMAIL' | 'VOICE';
};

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
  return createRecord('skaiMessages', {
    name: args.subject.slice(0, 200),
    body: args.body,
    channel: notificationChannel(ticket.channel),
    purpose: args.purpose,
    status: 'SEND',
    personId: requesterId,
    companyId: ticket.companyId ?? null,
    ticketId: ticket.id,
  });
};
