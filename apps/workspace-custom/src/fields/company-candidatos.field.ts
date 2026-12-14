import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'd482fda5-aa1b-4b98-8dc3-f81cc3482905',
  type: FieldType.RELATION,
  name: 'candidatos',
  label: 'Candidatos',
  description: 'Companies Posible cliente',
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
  relationTargetFieldMetadataUniversalIdentifier: '9f91435b-a50e-4390-a126-2137f22081c0',
  relationTargetObjectMetadataUniversalIdentifier: '62811a02-d6b7-41af-9a29-34fabf549080',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
