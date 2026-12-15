import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'ab53ff9f-eaad-4910-b3c3-e809048c14fa',
  type: FieldType.RELATION,
  name: 'llamadas',
  label: 'Llamadas',
  description: 'Companies Llamada',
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
  relationTargetFieldMetadataUniversalIdentifier: '2df02461-5d37-422f-b051-d249127577c0',
  relationTargetObjectMetadataUniversalIdentifier: '22478f00-e7e3-44ce-83fb-cead91c0140f',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
