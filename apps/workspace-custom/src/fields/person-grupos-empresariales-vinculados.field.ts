import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '1f36cdd7-d15d-4170-a6df-0dd85134664d',
  type: FieldType.RELATION,
  name: 'gruposEmpresarialesVinculados',
  label: 'Grupos empresariales vinculados',
  description: 'People Grupo empresarial',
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
  relationTargetFieldMetadataUniversalIdentifier: '83ef5f9e-5349-457e-9cb8-e55214510341',
  relationTargetObjectMetadataUniversalIdentifier: '85260a65-a721-4a86-802a-084cdc045db9',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
