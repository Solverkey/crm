import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
} from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '5ee17412-a2a4-47d6-a19c-cfdcb4f8628a',
  type: FieldType.RELATION,
  name: 'businessGroup',
  label: 'Grupo empresarial',
  description: 'Companies tied to the Grupo empresarial',
  icon: 'IconBuildingCommunity',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
  relationTargetFieldMetadataUniversalIdentifier: '19039a3f-cf8c-45cb-b3c2-80fcd471f1b8',
  relationTargetObjectMetadataUniversalIdentifier: '85260a65-a721-4a86-802a-084cdc045db9',
  universalSettings: {
    onDelete: OnDeleteAction.SET_NULL,
    relationType: RelationType.MANY_TO_ONE,
    joinColumnName: 'businessGroupId',
  },
});
