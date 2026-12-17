import { defineLogicFunction } from 'twenty-sdk/define';
import { listConnections, listMessageChannels, type InputJsonSchema } from 'twenty-sdk/logic-function';

import { FN } from 'src/constants/ids';
import { backfillConversations, ensureChannel, kindFromProviderName } from 'src/lib/skai-channel';

const inputSchema: InputJsonSchema = {
  type: 'object',
  properties: {
    repair: {
      type: 'boolean',
      description: 'Crear el canal de las conexiones de SKAI que no lo tengan.',
    },
    backfill: {
      type: 'boolean',
      description: 'Llevar a las conversaciones las comunicaciones de WhatsApp/correo ya enviadas. No envía nada.',
    },
  },
};

// Estado de las conversaciones de SKAI: conexiones (sin claves) y canales.
const handler = async ({ repair, backfill }: { repair?: boolean; backfill?: boolean } = {}) => {
  const connections = (await listConnections()).filter((c) => kindFromProviderName(c.providerName));
  const channels = await listMessageChannels();
  const repaired: unknown[] = [];
  if (repair) {
    for (const c of connections) {
      if (!channels.some((ch) => ch.connectedAccountId === c.id)) {
        try {
          repaired.push(await ensureChannel(c.id, c.providerName));
        } catch (error) {
          repaired.push({ connection: c.id, error: error instanceof Error ? error.message : String(error) });
        }
      }
    }
  }
  return {
    connections: connections.map((c: any) => ({
      id: c.id,
      providerName: c.providerName,
      name: c.name,
      scope: c.scope,
      authFailedAt: c.authFailedAt ?? null,
    })),
    channels: (repair ? await listMessageChannels() : channels).map((ch) => ({
      id: ch.id,
      handle: ch.handle,
      displayName: ch.displayName,
      visibility: ch.visibility,
      connectedAccountId: ch.connectedAccountId,
      isSyncEnabled: ch.isSyncEnabled,
      messagingProvider: ch.messagingProviderUniversalIdentifier,
    })),
    repaired,
    backfill: backfill ? await backfillConversations() : undefined,
  };
};

export default defineLogicFunction({
  universalIdentifier: FN.TOOL_SKAI_CHANNEL_STATUS,
  name: 'skai_channel_status',
  description: 'Estado de las conversaciones de WhatsApp y correo por SKAI: conexiones y canales. Con repair crea los canales que falten; con backfill trae el historial de envíos.',
  timeoutSeconds: 60,
  handler,
  toolTriggerSettings: { inputSchema },
});
