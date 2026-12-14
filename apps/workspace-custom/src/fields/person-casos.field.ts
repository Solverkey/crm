import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '1003fcef-18ae-474a-9cd7-33c6117a43be',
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
  objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
  relationTargetFieldMetadataUniversalIdentifier: 'b0e02913-fb6f-4e5f-b655-a472a87d6260',
  relationTargetObjectMetadataUniversalIdentifier: '054ca417-babd-4928-a424-db29d73ed093',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
