import { defineMessagingProvider } from 'twenty-sdk/define';

import { FN, SKAI_CONN, SKAI_MSGP } from 'src/constants/ids';

// Conversaciones por correo (hilo de correo), en las fichas de Contacto y Cuenta.
// Lo que se escribe sale por la campaña a demanda de correo de SKAI.
export default defineMessagingProvider({
  universalIdentifier: SKAI_MSGP.EMAIL,
  name: 'skai-correo',
  displayName: 'Correo (SKAI)',
  connectionProviderUniversalIdentifier: SKAI_CONN.EMAIL,
  sendMessageLogicFunctionUniversalIdentifier: FN.SKAI_CHANNEL_SEND,
  startConversationLogicFunctionUniversalIdentifier: FN.SKAI_CHANNEL_START,
  conversationStyle: 'email',
});
