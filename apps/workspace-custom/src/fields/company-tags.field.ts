import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '4db602a9-24a8-4ca6-9df0-e17fcebeeb12',
  type: FieldType.MULTI_SELECT,
  name: 'tags',
  label: 'Etiquetas',
  description: 'Etiquetas libres. «Demo» marca los datos de demostración.',
  icon: 'IconTag',
  options: [
    {
      id: 'b6f8a31d-494f-4567-8f33-881d21726c62',
      value: 'DEMO',
      label: 'Demo',
      position: 0,
      color: 'orange',
    },
  ],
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
