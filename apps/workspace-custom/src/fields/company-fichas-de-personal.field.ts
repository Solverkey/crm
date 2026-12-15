import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'bfc0879d-362a-4557-bd53-6167fec94fce',
  type: FieldType.RELATION,
  name: 'fichasDePersonal',
  label: 'Fichas de personal',
  description: 'Companies Personal',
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
  relationTargetFieldMetadataUniversalIdentifier: '2ec97919-4990-439f-8262-961a5e438b5a',
  relationTargetObjectMetadataUniversalIdentifier: '7acb468c-3222-4935-8240-b7edaeacbfd2',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
