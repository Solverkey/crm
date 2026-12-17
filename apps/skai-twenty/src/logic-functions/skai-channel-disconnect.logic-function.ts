import { defineLogicFunction } from 'twenty-sdk/define';
import { deleteMessageChannel, listMessageChannels } from 'twenty-sdk/logic-function';

import { FN } from 'src/constants/ids';

type Payload = { connectedAccountId: string };

// Al desconectar: quita el canal. Las Comunicaciones SKAI no se tocan.
const handler = async ({ connectedAccountId }: Payload) => {
  const channels = await listMessageChannels({ connectedAccountId });
  await Promise.all(channels.map((c) => deleteMessageChannel(c.id)));
  return { deleted: channels.length };
};

export default defineLogicFunction({
  universalIdentifier: FN.SKAI_CHANNEL_DISCONNECT,
  name: 'skai-channel-disconnect',
  description: 'Quita el canal de conversaciones de SKAI al desconectarlo.',
  timeoutSeconds: 30,
  handler,
});
