import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
} from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '8441137a-b00d-4246-940f-c4a631764cbf',
  type: FieldType.RELATION,
  name: 'businessGroup',
  label: 'Grupo empresarial',
  description: 'People tied to the Grupo empresarial',
  icon: 'IconUsers',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
  relationTargetFieldMetadataUniversalIdentifier: '2bb9c19a-2e0f-4d36-adeb-447a8a61b7e4',
  relationTargetObjectMetadataUniversalIdentifier: '85260a65-a721-4a86-802a-084cdc045db9',
  universalSettings: {
    onDelete: OnDeleteAction.SET_NULL,
    relationType: RelationType.MANY_TO_ONE,
    joinColumnName: 'businessGroupId',
  },
});
