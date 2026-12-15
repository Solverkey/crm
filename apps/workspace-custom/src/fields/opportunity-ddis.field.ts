import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'fd996b58-ee95-48c0-87de-454895cf0f60',
  type: FieldType.RELATION,
  name: 'ddis',
  label: 'DDIs',
  description: 'Opportunities DDI',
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
  relationTargetFieldMetadataUniversalIdentifier: 'a84dcb34-8459-488b-9184-4e17d62a91a6',
  relationTargetObjectMetadataUniversalIdentifier: '53ebe48a-c424-4dad-9ec4-86fd54c4d656',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
