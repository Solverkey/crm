import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '158a41db-b630-4877-b7b7-5f7664dbbd5a',
  type: FieldType.RELATION,
  name: 'posiblesClientesPropietario',
  label: 'Posibles clientes (propietario)',
  description: 'WorkspaceMembers Posible cliente',
  icon: 'IconUserPlus',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-3319-4234-a34c-82d5c0e881a6',
  relationTargetFieldMetadataUniversalIdentifier: 'a9374e32-a5bd-4c59-b94c-9187a7bfec82',
  relationTargetObjectMetadataUniversalIdentifier: '62811a02-d6b7-41af-9a29-34fabf549080',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
