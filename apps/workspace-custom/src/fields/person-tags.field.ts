import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '19662665-2fb4-4a7a-8884-4f4c74520a57',
  type: FieldType.MULTI_SELECT,
  name: 'tags',
  label: 'Etiquetas',
  description: 'Etiquetas libres. «Demo» marca los datos de demostración.',
  icon: 'IconTag',
  options: [
    {
      id: '2ba425b3-84f9-4e49-a7de-a40c053b6804',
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
  objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
  universalSettings: null,
  formula: null,
});
