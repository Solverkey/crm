import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'a7243de3-8def-4239-a8fe-4bf992a6a449',
  type: FieldType.RELATION,
  name: 'presupuestosPropietario',
  label: 'Presupuestos (propietario)',
  description: 'WorkspaceMembers Presupuesto',
  icon: 'IconFileInvoice',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-3319-4234-a34c-82d5c0e881a6',
  relationTargetFieldMetadataUniversalIdentifier: 'd53758a4-f4e0-4e09-bcba-cf4ed078977e',
  relationTargetObjectMetadataUniversalIdentifier: '1956efb6-0e83-4f4e-9081-deb7ac8b0699',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
