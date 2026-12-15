import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '7b6d61ce-9b08-4c04-bf6f-d336c9afb4f5',
  type: FieldType.RELATION,
  name: 'ordenesDeVenta',
  label: 'Órdenes de venta',
  description: 'People Orden de venta',
  icon: 'IconTruck',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
  relationTargetFieldMetadataUniversalIdentifier: '88589be3-8918-4886-a5e2-d69d2f6aeb79',
  relationTargetObjectMetadataUniversalIdentifier: 'd1d0f6ab-9e49-4fda-bd90-8bd812d312f9',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
