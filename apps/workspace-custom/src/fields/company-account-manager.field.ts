import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
} from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'ccf63436-cb92-492b-b055-2f168b6d9c97',
  type: FieldType.RELATION,
  name: 'accountManager',
  label: 'Gerente de cuenta',
  description: 'Companies tied to the Personal',
  icon: 'IconUserStar',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
  relationTargetFieldMetadataUniversalIdentifier: 'bc795a81-1c70-4241-b6e4-7ef52d791759',
  relationTargetObjectMetadataUniversalIdentifier: '7acb468c-3222-4935-8240-b7edaeacbfd2',
  universalSettings: {
    onDelete: OnDeleteAction.SET_NULL,
    relationType: RelationType.MANY_TO_ONE,
    joinColumnName: 'accountManagerId',
  },
});
