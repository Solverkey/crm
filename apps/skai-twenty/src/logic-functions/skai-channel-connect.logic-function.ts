import { defineLogicFunction } from 'twenty-sdk/define';

import { FN } from 'src/constants/ids';
import { ensureChannel } from 'src/lib/skai-channel';

type Payload = { connectedAccountId: string; connectionProviderName: string };

// Al conectar: crea el canal de la conexión (uno por conexión).
const handler = async ({ connectedAccountId, connectionProviderName }: Payload) =>
  ensureChannel(connectedAccountId, connectionProviderName);

export default defineLogicFunction({
  universalIdentifier: FN.SKAI_CHANNEL_CONNECT,
  name: 'skai-channel-connect',
  description: 'Crea el canal de conversaciones de SKAI (WhatsApp o correo) al conectarlo.',
  timeoutSeconds: 30,
  handler,
});
