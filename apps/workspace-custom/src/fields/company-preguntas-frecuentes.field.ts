import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'a57aef33-0792-49f0-a3cb-9ae8ba9427a3',
  type: FieldType.RELATION,
  name: 'preguntasFrecuentes',
  label: 'Preguntas frecuentes',
  description: 'Companies Pregunta frecuente',
  icon: 'IconBuilding',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
  relationTargetFieldMetadataUniversalIdentifier: '9867a3ed-f25e-446e-aace-00eaf313ec4f',
  relationTargetObjectMetadataUniversalIdentifier: 'fb31d0ef-b903-48e1-b6fc-5a8f42d71939',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
