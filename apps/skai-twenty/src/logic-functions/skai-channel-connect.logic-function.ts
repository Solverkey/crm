import { defineLogicFunction, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';
import { createMessageChannel, listMessageChannels } from 'twenty-sdk/logic-function';

import { FN } from 'src/constants/ids';
import { CHANNEL_HANDLE, CHANNEL_NAME, kindFromProviderName, PROVIDER } from 'src/lib/skai-channel';

const PERSON = STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person;

type Payload = { connectedAccountId: string; connectionProviderName: string };

// Al conectar: crea el canal (uno por conexión). Visible para todo el equipo,
// como una bandeja compartida de soporte. Casa los contactos por móvil
// (WhatsApp) o por correo.
const handler = async ({ connectedAccountId, connectionProviderName }: Payload) => {
  const kind = kindFromProviderName(connectionProviderName);
  if (!kind) return { skipped: connectionProviderName };
  const existing = await listMessageChannels({ connectedAccountId });
  if (existing.length > 0) return { channelId: existing[0].id, reused: true };
  const channel = await createMessageChannel({
    connectedAccountId,
    handle: CHANNEL_HANDLE[kind],
    displayName: CHANNEL_NAME[kind],
    visibility: 'SHARE_EVERYTHING',
    messagingProvider: { universalIdentifier: PROVIDER[kind].messaging },
    participantHandleFieldUniversalIdentifier:
      kind === 'WHATSAPP'
        ? PERSON.fields.phones.universalIdentifier
        : PERSON.fields.emails.universalIdentifier,
  });
  return { channelId: channel.id };
};

export default defineLogicFunction({
  universalIdentifier: FN.SKAI_CHANNEL_CONNECT,
  name: 'skai-channel-connect',
  description: 'Crea el canal de conversaciones de SKAI (WhatsApp o correo) al conectarlo.',
  timeoutSeconds: 30,
  handler,
});
