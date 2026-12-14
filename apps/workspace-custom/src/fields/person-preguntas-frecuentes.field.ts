import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '44850321-60d7-43c0-8315-d9072cd9e8ec',
  type: FieldType.RELATION,
  name: 'preguntasFrecuentes',
  label: 'Preguntas frecuentes',
  description: 'People Pregunta frecuente',
  icon: 'IconUser',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
  relationTargetFieldMetadataUniversalIdentifier: 'b1331dc6-f2a9-418f-9a35-c632d0e5b765',
  relationTargetObjectMetadataUniversalIdentifier: 'fb31d0ef-b903-48e1-b6fc-5a8f42d71939',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
