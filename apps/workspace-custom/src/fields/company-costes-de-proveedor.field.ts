import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '7274b7b5-ce02-4263-acde-0a7647f36f84',
  type: FieldType.RELATION,
  name: 'costesDeProveedor',
  label: 'Costes de proveedor',
  description: 'Companies Coste de proveedor',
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
  relationTargetFieldMetadataUniversalIdentifier: '6e6aaa3c-0f99-4d69-b59e-5753eadb0d53',
  relationTargetObjectMetadataUniversalIdentifier: '7aa9248d-9ca5-4c39-a4df-4cb7ae94b7b3',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
