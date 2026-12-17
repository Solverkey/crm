import { defineField, FieldType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';

import { COMPANY_F } from 'src/constants/ids';
import { NOTIFY_CHANNEL_OPTIONS } from 'src/lib/notify-channel-options';

// Canal de avisos por defecto para los contactos de la empresa que lo tengan
// en «Automático» (p. ej. «Correo» para una empresa con fijos sin WhatsApp).
export default defineField({
  universalIdentifier: COMPANY_F.NOTIFY_CHANNEL,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  type: FieldType.SELECT,
  name: 'notifyChannel',
  label: 'Canal de avisos',
  description:
    'Canal de los avisos de soporte para los contactos que lo tengan en Automático. Automático: WhatsApp si el contacto tiene móvil y correo si solo tiene fijo.',
  icon: 'IconBellRinging',
  defaultValue: "'AUTO'",
  options: NOTIFY_CHANNEL_OPTIONS,
});
