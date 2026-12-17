import { defineField, FieldType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';

import { PERSON_F } from 'src/constants/ids';
import { NOTIFY_CHANNEL_OPTIONS } from 'src/lib/notify-channel-options';

// Por dónde recibe el contacto los avisos de sus tickets. «Automático» usa lo
// que diga su empresa y, si tampoco lo dice, WhatsApp si tiene móvil y correo
// si solo tiene fijo.
export default defineField({
  universalIdentifier: PERSON_F.NOTIFY_CHANNEL,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.SELECT,
  name: 'notifyChannel',
  label: 'Canal de avisos',
  description:
    'Por dónde recibe los avisos de soporte. Automático: lo que diga su empresa; si no, WhatsApp si tiene móvil y correo si solo tiene fijo.',
  icon: 'IconBellRinging',
  defaultValue: "'AUTO'",
  options: NOTIFY_CHANNEL_OPTIONS,
});
