import { defineLogicFunction } from 'twenty-sdk/define';
import type { DatabaseEventPayload, ObjectRecordUpdateEvent } from 'twenty-sdk/logic-function';

import { FN, OBJ } from 'src/constants/ids';
import { mirrorOutgoing } from 'src/lib/skai-channel';
import { dispatchSkaiMessage } from 'src/lib/skai-dispatch';
import { errorMessage, updateRecord } from 'src/lib/twenty';

type Row = Record<string, any>;

// Lanza por SKAI una comunicación en estado «Enviar» y, si es WhatsApp o
// correo, la deja también en la conversación del contacto.
const handler = async (event: DatabaseEventPayload<ObjectRecordUpdateEvent<Row>>) => {
  if (!/\.(created|updated)$/.test(event.name)) return { skipped: event.name };
  const message = event.properties.after;
  if (message.status !== 'SEND') return { skipped: 'no está en Enviar' };

  try {
    const result = await dispatchSkaiMessage(message);
    if (!result.ok) return { failed: result.error };
    const thread = message.fromChannel
      ? undefined
      : await mirrorOutgoing(message, { destination: result.destination, person: result.person });
    return { launchId: result.launchId, replayed: result.replayed, thread };
  } catch (error) {
    await updateRecord('skaiMessages', message.id, {
      status: 'FAILED',
      errorMessage: `Error inesperado: ${errorMessage(error)}`.slice(0, 1000),
    });
    throw error;
  }
};

export default defineLogicFunction({
  universalIdentifier: FN.SKAI_SEND,
  name: 'skai-send',
  description: 'Lanza por una campaña a demanda de SKAI las comunicaciones que pasan a «Enviar».',
  timeoutSeconds: 150,
  handler,
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: OBJ.SKAI_MESSAGE,
    action: '*',
    condition: "status == 'SEND'",
  },
});
