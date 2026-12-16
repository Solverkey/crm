import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'f42ff2c7-c8bf-4b20-be6c-31a6b308828f',
  type: FieldType.TEXT,
  name: 'zohoId',
  label: 'ID Zoho',
  description: 'Identificador del registro en Zoho CRM (importación)',
  icon: 'IconId',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-1ba1-48ba-bc83-ef7e5990ed10',
  universalSettings: null,
  formula: null,
});
