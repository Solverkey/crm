import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '85a56579-1941-46ca-8f6d-0d7d9e1bb813',
  type: FieldType.RELATION,
  name: 'ddis',
  label: 'DDIs',
  description: 'Companies DDI',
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
  relationTargetFieldMetadataUniversalIdentifier: 'f7c9488d-3819-4d56-a55d-e729bb96be53',
  relationTargetObjectMetadataUniversalIdentifier: '53ebe48a-c424-4dad-9ec4-86fd54c4d656',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
