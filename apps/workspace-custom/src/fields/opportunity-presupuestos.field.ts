import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'c7465253-30aa-4ef7-8f57-133d471f3fad',
  type: FieldType.RELATION,
  name: 'presupuestos',
  label: 'Presupuestos',
  description: 'Opportunities Presupuesto',
  icon: 'IconFileInvoice',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-9549-49dd-b2b2-883999db8938',
  relationTargetFieldMetadataUniversalIdentifier: 'fe9289c7-afe0-4751-b5a2-aa43313b33a1',
  relationTargetObjectMetadataUniversalIdentifier: '1956efb6-0e83-4f4e-9081-deb7ac8b0699',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
