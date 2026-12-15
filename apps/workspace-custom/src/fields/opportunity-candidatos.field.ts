import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'baf6f6bd-8035-45bb-b1cc-4def0ed2083a',
  type: FieldType.RELATION,
  name: 'candidatos',
  label: 'Candidatos',
  description: 'Opportunities Posible cliente',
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
  relationTargetFieldMetadataUniversalIdentifier: 'c5a6f5aa-c006-42eb-9631-787a7d62ffd2',
  relationTargetObjectMetadataUniversalIdentifier: '62811a02-d6b7-41af-9a29-34fabf549080',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
