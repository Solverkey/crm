import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '81407511-7019-4206-914e-bd2f70a3c977',
  type: FieldType.RELATION,
  name: 'accionesSkai',
  label: 'Acciones SKAI',
  description: 'People Acción SKAI',
  icon: 'IconSend',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
  relationTargetFieldMetadataUniversalIdentifier: 'd0c61a4b-3f4c-4e40-a9e7-dd96e03a4f64',
  relationTargetObjectMetadataUniversalIdentifier: 'f984f8b3-683d-4f66-9ad9-90d8a1bc86b8',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
