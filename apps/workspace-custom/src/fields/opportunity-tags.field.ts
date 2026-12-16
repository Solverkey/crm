import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '34c84e81-0587-400a-95b0-e75068d9bf7f',
  type: FieldType.MULTI_SELECT,
  name: 'tags',
  label: 'Etiquetas',
  description: 'Etiquetas libres. «Demo» marca los datos de demostración.',
  icon: 'IconTag',
  options: [
    {
      id: 'ec722e91-4f2d-4c06-91e8-a837dc4a8346',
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
  objectUniversalIdentifier: '20202020-9549-49dd-b2b2-883999db8938',
  universalSettings: null,
  formula: null,
});
