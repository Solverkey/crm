import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'f89bdc5b-5b8d-48ef-964d-ce3bd4e3694e',
  type: FieldType.RELATION,
  name: 'ddis',
  label: 'DDIs',
  description: 'People DDI',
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
  relationTargetFieldMetadataUniversalIdentifier: '1abbbb9e-c0c1-4f4c-8e80-09cb47174652',
  relationTargetObjectMetadataUniversalIdentifier: '53ebe48a-c424-4dad-9ec4-86fd54c4d656',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
