import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '4b680e16-e930-497a-a760-27c3ab17e19a',
  type: FieldType.MULTI_SELECT,
  name: 'tags',
  label: 'Etiquetas',
  description: 'Etiquetas libres. «Demo» marca los datos de demostración.',
  icon: 'IconTag',
  options: [
    {
      id: 'ff54c3e8-eee2-45db-95bd-cf893898723f',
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
  objectUniversalIdentifier: '4760900c-c04e-45de-af1d-b8b2d174a596',
  universalSettings: null,
  formula: null,
});
