import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'a6a88dff-52d4-4891-b779-a88eee2875bd',
  type: FieldType.RELATION,
  name: 'casos',
  label: 'Tickets',
  description: 'Tickets de soporte vinculados a esta ficha.',
  icon: 'IconTicket',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
  relationTargetFieldMetadataUniversalIdentifier: 'b9892fd0-eef3-4870-8920-c40965768a05',
  relationTargetObjectMetadataUniversalIdentifier: '054ca417-babd-4928-a424-db29d73ed093',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
