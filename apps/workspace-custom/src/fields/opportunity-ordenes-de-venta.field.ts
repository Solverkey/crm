import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'c0e4a8ff-8233-4af1-b232-68b785d0b202',
  type: FieldType.RELATION,
  name: 'ordenesDeVenta',
  label: 'Órdenes de venta',
  description: 'Opportunities Orden de venta',
  icon: 'IconTruck',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-9549-49dd-b2b2-883999db8938',
  relationTargetFieldMetadataUniversalIdentifier: 'abd083d7-e7be-49f6-ac38-3cae04946c4c',
  relationTargetObjectMetadataUniversalIdentifier: 'd1d0f6ab-9e49-4fda-bd90-8bd812d312f9',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
