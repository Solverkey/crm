import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'e5050982-6d53-418c-a490-a59fc7105fe3',
  type: FieldType.EMAILS,
  name: 'emails',
  label: 'Correos',
  description: 'Correo general y de facturas',
  icon: 'IconMail',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
  universalSettings: null,
  formula: null,
});
