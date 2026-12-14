import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '43dfe9f7-ad3b-4a4b-ae73-5e3a8343aaed',
  type: FieldType.RELATION,
  name: 'fichasDePersonal',
  label: 'Fichas de personal',
  description: 'Opportunities Personal',
  icon: 'IconTargetArrow',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-9549-49dd-b2b2-883999db8938',
  relationTargetFieldMetadataUniversalIdentifier: '6a2cd051-245a-45bc-8ffd-41ca50546160',
  relationTargetObjectMetadataUniversalIdentifier: '7acb468c-3222-4935-8240-b7edaeacbfd2',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
