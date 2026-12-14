import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'cca2b40c-3796-4c2e-bb59-bde1cfcd5d47',
  type: FieldType.RELATION,
  name: 'presupuestos',
  label: 'Presupuestos',
  description: 'People Presupuesto',
  icon: 'IconFileInvoice',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
  relationTargetFieldMetadataUniversalIdentifier: '4afe1f5e-e5c7-4651-8f82-4f9f58e06dcc',
  relationTargetObjectMetadataUniversalIdentifier: '1956efb6-0e83-4f4e-9081-deb7ac8b0699',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
