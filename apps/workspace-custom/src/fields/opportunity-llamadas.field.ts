import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'da6147c9-3cda-4042-91cf-9ae96e3a072d',
  type: FieldType.RELATION,
  name: 'llamadas',
  label: 'Llamadas',
  description: 'Opportunities Llamada',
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
  relationTargetFieldMetadataUniversalIdentifier: '731b031f-6f99-4165-a1e7-4dabb1fb0725',
  relationTargetObjectMetadataUniversalIdentifier: '22478f00-e7e3-44ce-83fb-cead91c0140f',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
