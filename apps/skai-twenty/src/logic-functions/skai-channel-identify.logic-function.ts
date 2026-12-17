import { defineLogicFunction } from 'twenty-sdk/define';
import type { IdentifyAccountPayload, IdentifyAccountResult } from 'twenty-sdk/logic-function';

import { FN } from 'src/constants/ids';
import { describeSkaiError, getMe, skaiConfig } from 'src/lib/skai';
import { kindFromProviderName, CHANNEL_NAME } from 'src/lib/skai-channel';

// Al pegar la clave de SKAI en «Añadir conexión»: comprueba que vale y que
// puede lanzar campañas. Si no, la conexión no se guarda y se dice por qué.
const handler = async (payload: IdentifyAccountPayload): Promise<IdentifyAccountResult> => {
  const config = { ...skaiConfig(), apiKey: payload.accessToken?.trim() };
  const response = await getMe(config);
  if (!response.ok) {
    throw new Error(`SKAI no acepta la clave: ${describeSkaiError(response)}`);
  }
  const me = response.body;
  if (!(me.scopes ?? []).includes('campaigns:launch')) {
    throw new Error('La clave de SKAI no tiene el permiso campaigns:launch (lanzar campañas a demanda).');
  }
  const kind = kindFromProviderName(payload.connectionProviderName) ?? 'WHATSAPP';
  return {
    externalAccountId: me.tenant_id ?? me.id ?? null,
    handle: me.key_prefix ?? undefined,
    name: `${CHANNEL_NAME[kind]} · ${me.name ?? 'clave de SKAI'}`,
  };
};

export default defineLogicFunction({
  universalIdentifier: FN.SKAI_CHANNEL_IDENTIFY,
  name: 'skai-channel-identify',
  description: 'Comprueba la clave de SKAI al conectar el canal de WhatsApp o de correo.',
  timeoutSeconds: 10,
  handler,
});
