import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '72d2b432-f976-418d-b13f-0e2862fcfd54',
  type: FieldType.RELATION,
  name: 'preguntasFrecuentes',
  label: 'Preguntas frecuentes',
  description: 'Opportunities Pregunta frecuente',
  icon: 'IconTargetArrow',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-9549-49dd-b2b2-883999db8938',
  relationTargetFieldMetadataUniversalIdentifier: '4a0daf6e-e81c-4b7c-a483-31cd86db9a14',
  relationTargetObjectMetadataUniversalIdentifier: 'fb31d0ef-b903-48e1-b6fc-5a8f42d71939',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
