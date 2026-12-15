import { defineField, FieldType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';

import { PERSON_F } from 'src/constants/ids';

// Solo los contactos con este campo relleno se pueden verificar con AuthPoint
// desde SKAI. El usuario sale de aquí, nunca de lo que diga quien llama.
export default defineField({
  universalIdentifier: PERSON_F.AUTHPOINT_LOGIN,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.TEXT,
  name: 'authpointLogin',
  label: 'Usuario AuthPoint',
  description:
    'Usuario o correo del contacto en WatchGuard AuthPoint. Si está relleno, el agente de SKAI puede verificar su identidad con una notificación push o un código OTP.',
  icon: 'IconShieldLock',
});
