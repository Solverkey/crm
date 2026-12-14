import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'f8cfb0f8-d790-4d80-8db1-9952bc39e0fc',
  type: FieldType.RELATION,
  name: 'presupuestos',
  label: 'Presupuestos',
  description: 'Companies Presupuesto',
  icon: 'IconFileInvoice',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
  relationTargetFieldMetadataUniversalIdentifier: '055703cb-7e49-422b-985c-574c1a14e41e',
  relationTargetObjectMetadataUniversalIdentifier: '1956efb6-0e83-4f4e-9081-deb7ac8b0699',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
