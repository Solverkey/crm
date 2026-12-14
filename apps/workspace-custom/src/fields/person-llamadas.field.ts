import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'bd58ee0e-d283-46cf-973c-5d80352981fe',
  type: FieldType.RELATION,
  name: 'llamadas',
  label: 'Llamadas',
  description: 'People Llamada',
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
  relationTargetFieldMetadataUniversalIdentifier: 'cd67e3d0-4f5d-4326-8eed-9b69c16317bb',
  relationTargetObjectMetadataUniversalIdentifier: '22478f00-e7e3-44ce-83fb-cead91c0140f',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
