import { defineLogicFunction } from 'twenty-sdk/define';
import type { StartAppConversationPayload, StartAppConversationResult } from 'twenty-sdk/logic-function';

import { FN } from 'src/constants/ids';
import { destinationFor } from 'src/lib/skai-dispatch';
import { kindFromProviderName, sendFromChannel } from 'src/lib/skai-channel';
import { getRecord } from 'src/lib/twenty';

// «Nuevo mensaje» desde la ficha de un contacto: sale por la campaña a demanda
// de SKAI del canal (WhatsApp o correo) y abre o continúa su conversación.
const handler = async (payload: StartAppConversationPayload): Promise<StartAppConversationResult> => {
  const kind = kindFromProviderName(payload.messagingProviderName);
  if (!kind) throw new Error(`Canal desconocido: ${payload.messagingProviderName}`);
  const recipient = payload.recipients[0];
  if (!recipient) throw new Error('Falta el destinatario.');

  const person = await getRecord<Record<string, any>>('people', recipient.personId);
  // El dato del contacto manda (en WhatsApp, su móvil); si no, el que da Twenty.
  const destination =
    destinationFor(kind, undefined, person) ?? destinationFor(kind, recipient.handle ?? undefined, undefined);
  if (!destination) {
    throw new Error(
      kind === 'WHATSAPP'
        ? 'El contacto no tiene móvil (un fijo no tiene WhatsApp): añádelo o escríbele por correo.'
        : 'El contacto no tiene un correo válido.',
    );
  }

  const sent = await sendFromChannel({
    kind,
    connectedAccountId: payload.connectedAccountId,
    idempotencyKey: payload.idempotencyKey,
    text: payload.text,
    destination,
    person: person ?? { id: recipient.personId },
  });
  return {
    externalId: sent.messageId,
    threadExternalId: sent.threadExternalId,
    sentAt: new Date().toISOString(),
    recipients: [{ personId: recipient.personId, handle: sent.destination }],
  };
};

export default defineLogicFunction({
  universalIdentifier: FN.SKAI_CHANNEL_START,
  name: 'skai-channel-start',
  description: 'Empieza una conversación de WhatsApp o correo por SKAI desde la ficha de un contacto.',
  timeoutSeconds: 150,
  handler,
});
