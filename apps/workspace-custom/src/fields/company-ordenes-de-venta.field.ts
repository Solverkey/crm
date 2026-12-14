import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '03d76d1c-5855-4005-985d-016b31d9c5b7',
  type: FieldType.RELATION,
  name: 'ordenesDeVenta',
  label: 'Órdenes de venta',
  description: 'Companies Orden de venta',
  icon: 'IconTruck',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
  relationTargetFieldMetadataUniversalIdentifier: '4506fe10-a453-44bf-9f73-641fc2253a22',
  relationTargetObjectMetadataUniversalIdentifier: 'd1d0f6ab-9e49-4fda-bd90-8bd812d312f9',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
