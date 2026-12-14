import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'ef1fe1b6-a399-4510-aa5a-1ab0ace760ca',
  type: FieldType.RELATION,
  name: 'actividades',
  label: 'Actividades',
  description: 'Companies Actividad',
  icon: 'IconTimelineEvent',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
  relationTargetFieldMetadataUniversalIdentifier: '1272d0cb-4ada-4928-8f96-090e7aa38c7c',
  relationTargetObjectMetadataUniversalIdentifier: 'b39fee78-72a5-4061-b56b-8102727f47ea',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
