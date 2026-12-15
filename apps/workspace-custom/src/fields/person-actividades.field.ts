import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '9ecaec88-a75f-47b4-be5b-3f98c9a335af',
  type: FieldType.RELATION,
  name: 'actividades',
  label: 'Actividades',
  description: 'People Actividad',
  icon: 'IconTimelineEvent',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
  relationTargetFieldMetadataUniversalIdentifier: '14d5c302-7426-4b23-a532-fcd9c72a3e5c',
  relationTargetObjectMetadataUniversalIdentifier: 'b39fee78-72a5-4061-b56b-8102727f47ea',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
