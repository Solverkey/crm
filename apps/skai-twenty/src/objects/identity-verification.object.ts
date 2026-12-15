import {
  defineObject,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { OBJ, REV, VERIF_F } from 'src/constants/ids';
import { selectOptions } from 'src/utils/select-options';

// Registro de cada verificación de identidad con WatchGuard AuthPoint que pide
// el agente de SKAI. Sirve de auditoría, para limitar intentos por contacto
// (evita bombardear a alguien a notificaciones) y para que el push pendiente
// se pueda seguir consultando aunque la función MCP no guarde estado.
export default defineObject({
  universalIdentifier: OBJ.IDENTITY_VERIFICATION,
  nameSingular: 'identityVerification',
  namePlural: 'identityVerifications',
  labelSingular: 'Verificación de identidad',
  labelPlural: 'Verificaciones de identidad',
  description:
    'Cada vez que el agente de SKAI verifica a un contacto con WatchGuard AuthPoint (notificación push o código OTP). La crea la app; no se edita a mano.',
  icon: 'IconShieldCheck',
  color: 'green',
  fields: [
    {
      universalIdentifier: VERIF_F.METHOD,
      name: 'method',
      type: FieldType.SELECT,
      label: 'Método',
      icon: 'IconKey',
      defaultValue: "'PUSH'",
      options: selectOptions([
        ['PUSH', 'Notificación push', 'blue'],
        ['OTP', 'Código OTP', 'purple'],
      ]),
      disabledFieldPermissionActions: ['canUpdateFieldValue'],
    },
    {
      universalIdentifier: VERIF_F.STATUS,
      name: 'status',
      type: FieldType.SELECT,
      label: 'Resultado',
      icon: 'IconShieldCheck',
      defaultValue: "'PENDING'",
      options: selectOptions([
        ['PENDING', 'Pendiente', 'sky'],
        ['APPROVED', 'Verificado', 'green'],
        ['DENIED', 'Rechazado', 'red'],
        ['EXPIRED', 'Caducado', 'orange'],
        ['FAILED', 'Fallido', 'gray'],
      ]),
      disabledFieldPermissionActions: ['canUpdateFieldValue'],
    },
    {
      universalIdentifier: VERIF_F.LOGIN,
      name: 'login',
      type: FieldType.TEXT,
      label: 'Usuario AuthPoint',
      icon: 'IconUserShield',
      disabledFieldPermissionActions: ['canUpdateFieldValue'],
    },
    {
      universalIdentifier: VERIF_F.CHANNEL,
      name: 'channel',
      type: FieldType.SELECT,
      label: 'Canal',
      icon: 'IconBroadcast',
      defaultValue: "'SKAI'",
      options: selectOptions([
        ['PHONE', 'Teléfono', 'purple'],
        ['WHATSAPP', 'WhatsApp', 'grass'],
        ['WEB', 'Chat web', 'blue'],
        ['SKAI', 'SKAI', 'gray'],
      ]),
      disabledFieldPermissionActions: ['canUpdateFieldValue'],
    },
    {
      universalIdentifier: VERIF_F.DETAIL,
      name: 'detail',
      type: FieldType.TEXT,
      universalSettings: { displayedMaxRows: 3 },
      label: 'Detalle',
      description: 'Motivo devuelto por AuthPoint cuando no se verifica (con su código).',
      icon: 'IconInfoCircle',
      disabledFieldPermissionActions: ['canUpdateFieldValue'],
    },
    {
      universalIdentifier: VERIF_F.RESOLVED_AT,
      name: 'resolvedAt',
      type: FieldType.DATE_TIME,
      label: 'Resuelta el',
      icon: 'IconCalendarCheck',
      disabledFieldPermissionActions: ['canUpdateFieldValue'],
    },
    {
      universalIdentifier: VERIF_F.TRANSACTION_ID,
      name: 'transactionId',
      type: FieldType.TEXT,
      label: 'Transacción AuthPoint',
      icon: 'IconHash',
      isAuditLogged: false,
      disabledFieldPermissionActions: ['canUpdateFieldValue'],
    },
    {
      universalIdentifier: VERIF_F.PERSON,
      name: 'person',
      type: FieldType.RELATION,
      label: 'Contacto',
      icon: 'IconUser',
      relationTargetObjectMetadataUniversalIdentifier:
        STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
      relationTargetFieldMetadataUniversalIdentifier: REV.PERSON_IDENTITY_VERIFICATIONS,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
      },
    },
  ],
});
