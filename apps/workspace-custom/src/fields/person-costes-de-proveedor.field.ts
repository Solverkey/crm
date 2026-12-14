import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'f1493819-381d-4527-9eb5-36a9e51ced1d',
  type: FieldType.RELATION,
  name: 'costesDeProveedor',
  label: 'Costes de proveedor',
  description: 'People Coste de proveedor',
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
  relationTargetFieldMetadataUniversalIdentifier: '59c5b8b8-7d5a-4256-b158-2c49db4fc4bd',
  relationTargetObjectMetadataUniversalIdentifier: '7aa9248d-9ca5-4c39-a4df-4cb7ae94b7b3',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
