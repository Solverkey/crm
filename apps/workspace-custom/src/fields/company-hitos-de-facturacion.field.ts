import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '3850bf29-895d-4367-b5b5-c19ffc33b59e',
  type: FieldType.RELATION,
  name: 'hitosDeFacturacion',
  label: 'Hitos de facturación',
  description: 'Companies Hito de facturación',
  icon: 'IconBuilding',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
  relationTargetFieldMetadataUniversalIdentifier: '39584e68-967f-4806-83e0-a4b44a8941fa',
  relationTargetObjectMetadataUniversalIdentifier: '28c125be-9e01-4135-9792-ee5405bfb012',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
