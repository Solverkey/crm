import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '25830422-6b84-4401-a204-e1f0f0d52b35',
  type: FieldType.MULTI_SELECT,
  name: 'tags',
  label: 'Etiquetas',
  description: 'Etiquetas libres. «Demo» marca los datos de demostración.',
  icon: 'IconTag',
  options: [
    {
      id: 'bb1f0189-b0e0-4a7c-b033-0e0c2150fa64',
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
  objectUniversalIdentifier: '921fd0f4-6843-428b-b34e-58c4be759928',
  universalSettings: null,
  formula: null,
});
