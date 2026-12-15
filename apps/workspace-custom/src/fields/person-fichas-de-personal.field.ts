import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '81b71f68-b4ed-4a2c-a8d8-2aa5f532e513',
  type: FieldType.RELATION,
  name: 'fichasDePersonal',
  label: 'Fichas de personal',
  description: 'People Personal',
  icon: 'IconUser',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
  relationTargetFieldMetadataUniversalIdentifier: '0db234b3-83be-46d8-b976-74f805014354',
  relationTargetObjectMetadataUniversalIdentifier: '7acb468c-3222-4935-8240-b7edaeacbfd2',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
