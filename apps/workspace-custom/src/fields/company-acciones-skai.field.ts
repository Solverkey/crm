import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'b3489c3d-9730-475c-8cb5-5f8096b74b85',
  type: FieldType.RELATION,
  name: 'accionesSkai',
  label: 'Acciones SKAI',
  description: 'Companies Acción SKAI',
  icon: 'IconSend',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
  relationTargetFieldMetadataUniversalIdentifier: '66a01636-e6a1-45d4-9ef0-f2726664d089',
  relationTargetObjectMetadataUniversalIdentifier: 'f984f8b3-683d-4f66-9ad9-90d8a1bc86b8',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
