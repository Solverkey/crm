import { defineMessagingProvider } from 'twenty-sdk/define';

import { FN, SKAI_CONN, SKAI_MSGP } from 'src/constants/ids';

// Conversaciones de WhatsApp con burbujas, en las fichas de Contacto y Cuenta.
// Lo que se escribe sale por la campaña a demanda de WhatsApp de SKAI.
export default defineMessagingProvider({
  universalIdentifier: SKAI_MSGP.WHATSAPP,
  name: 'skai-whatsapp',
  displayName: 'WhatsApp (SKAI)',
  connectionProviderUniversalIdentifier: SKAI_CONN.WHATSAPP,
  sendMessageLogicFunctionUniversalIdentifier: FN.SKAI_CHANNEL_SEND,
  startConversationLogicFunctionUniversalIdentifier: FN.SKAI_CHANNEL_START,
  conversationStyle: 'chat',
});
