import { defineConnectionProvider } from 'twenty-sdk/define';

import { FN, SKAI_CONN } from 'src/constants/ids';

// «SKAI · Correo»: se conecta en Ajustes → Aplicaciones → SKAI para Twenty,
// pegando la clave de API de SKAI (skapi_…). Crea el canal de conversaciones por correo.
export default defineConnectionProvider({
  universalIdentifier: SKAI_CONN.EMAIL,
  name: 'skai-correo',
  displayName: 'SKAI · Correo',
  type: 'api-key',
  scope: 'WORKSPACE',
  identifyAccountLogicFunctionUniversalIdentifier: FN.SKAI_CHANNEL_IDENTIFY,
  onConnectLogicFunctionUniversalIdentifier: FN.SKAI_CHANNEL_CONNECT,
  onDisconnectLogicFunctionUniversalIdentifier: FN.SKAI_CHANNEL_DISCONNECT,
});
