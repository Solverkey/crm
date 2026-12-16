import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'bea91c62-55f5-43f6-8936-5c4eca3519cb',
  type: FieldType.RELATION,
  name: 'ordenesDeVentaPropietario',
  label: 'Órdenes de venta (propietario)',
  description: 'WorkspaceMembers Orden de venta',
  icon: 'IconShoppingCart',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-3319-4234-a34c-82d5c0e881a6',
  relationTargetFieldMetadataUniversalIdentifier: 'e2251950-4cdc-4901-97aa-e8496ee7ba76',
  relationTargetObjectMetadataUniversalIdentifier: 'd1d0f6ab-9e49-4fda-bd90-8bd812d312f9',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
