import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'aa2a7df2-b8cd-4f79-88b2-06c9f354dd52',
  type: FieldType.RELATION,
  name: 'sedes',
  label: 'Sedes',
  description: 'People Sede',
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
  relationTargetFieldMetadataUniversalIdentifier: '851c58ff-012f-4cb0-8fa3-5b374aacafaa',
  relationTargetObjectMetadataUniversalIdentifier: '6730dd0d-3cde-45bd-a928-c643485ccdf0',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
