import { defineLogicFunction } from 'twenty-sdk/define';
import type { SendAppMessagePayload, SendAppMessageResult } from 'twenty-sdk/logic-function';

import { FN } from 'src/constants/ids';
import {
  destinationFromThread,
  findPersonByHandle,
  kindFromProviderName,
  sendFromChannel,
  ticketFromThread,
} from 'src/lib/skai-channel';
import { getRecord, relationId } from 'src/lib/twenty';

// Responder dentro de una conversación de WhatsApp o correo: sale por la
// campaña a demanda de SKAI del canal, al mismo destino del hilo.
const handler = async (payload: SendAppMessagePayload): Promise<SendAppMessageResult> => {
  const kind = kindFromProviderName(payload.messagingProviderName);
  if (!kind) throw new Error(`Canal desconocido: ${payload.messagingProviderName}`);
  if ((payload.attachments ?? []).length > 0) {
    throw new Error('SKAI todavía no envía adjuntos desde Twenty: quita el adjunto.');
  }

  const ticketId = ticketFromThread(payload.threadExternalId);
  const ticket = ticketId ? await getRecord<Record<string, any>>('tickets', ticketId) : undefined;
  const destination =
    (kind === 'WHATSAPP' ? destinationFromThread(payload.threadExternalId) : undefined) ??
    payload.recipients.find((r) => r.handle && !r.handle.startsWith('skai-'))?.handle ??
    undefined;
  if (!destination) throw new Error('No sé a quién responder en esta conversación.');

  const person =
    (await getRecord<Record<string, any>>('people', relationId(ticket, 'person'))) ??
    (await findPersonByHandle(kind, destination));

  const sent = await sendFromChannel({
    kind,
    connectedAccountId: payload.connectedAccountId,
    idempotencyKey: payload.idempotencyKey,
    text: payload.text,
    subject: payload.conversationStyle === 'email' ? payload.email.subject : undefined,
    destination,
    person,
    ticketId,
    threadExternalId: payload.threadExternalId,
  });
  return { externalId: sent.messageId, sentAt: new Date().toISOString() };
};

export default defineLogicFunction({
  universalIdentifier: FN.SKAI_CHANNEL_SEND,
  name: 'skai-channel-send',
  description: 'Envía por SKAI la respuesta escrita en una conversación de WhatsApp o correo.',
  timeoutSeconds: 150,
  handler,
});
