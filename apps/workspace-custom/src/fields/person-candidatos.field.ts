import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'ddcaa80b-46bd-4b17-b587-b66f9e1cf9be',
  type: FieldType.RELATION,
  name: 'candidatos',
  label: 'Candidatos',
  description: 'People Posible cliente',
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
  relationTargetFieldMetadataUniversalIdentifier: '4064fa04-0e8c-4507-b11b-72375e0ca383',
  relationTargetObjectMetadataUniversalIdentifier: '62811a02-d6b7-41af-9a29-34fabf549080',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
