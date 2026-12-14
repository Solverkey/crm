import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '0ae8560f-a79a-46bd-af89-cdd128a02f2a',
  type: FieldType.RELATION,
  name: 'trabajosEnCola',
  label: 'Trabajos en cola',
  description: 'People Trabajo en cola',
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
  relationTargetFieldMetadataUniversalIdentifier: '9a52f5b3-432b-4e3d-8a94-0fc30c896130',
  relationTargetObjectMetadataUniversalIdentifier: 'd4b106a0-8b93-49e0-aa39-24bf7bb793a5',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
