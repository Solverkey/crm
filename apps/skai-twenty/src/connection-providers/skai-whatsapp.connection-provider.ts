import { defineConnectionProvider } from 'twenty-sdk/define';

import { FN, SKAI_CONN } from 'src/constants/ids';

// «SKAI · WhatsApp»: se conecta en Ajustes → Aplicaciones → SKAI para Twenty,
// pegando la clave de API de SKAI (skapi_…). Crea el canal de conversaciones de WhatsApp.
export default defineConnectionProvider({
  universalIdentifier: SKAI_CONN.WHATSAPP,
  name: 'skai-whatsapp',
  displayName: 'SKAI · WhatsApp',
  type: 'api-key',
  scope: 'WORKSPACE',
  identifyAccountLogicFunctionUniversalIdentifier: FN.SKAI_CHANNEL_IDENTIFY,
  onConnectLogicFunctionUniversalIdentifier: FN.SKAI_CHANNEL_CONNECT,
  onDisconnectLogicFunctionUniversalIdentifier: FN.SKAI_CHANNEL_DISCONNECT,
});
