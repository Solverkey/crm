import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '397679b5-651d-450e-81fb-204c2b562f67',
  type: FieldType.RELATION,
  name: 'sedes',
  label: 'Sedes',
  description: 'Opportunities Sede',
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
  relationTargetFieldMetadataUniversalIdentifier: 'c320f074-d11e-4858-b79e-c189073cff04',
  relationTargetObjectMetadataUniversalIdentifier: '6730dd0d-3cde-45bd-a928-c643485ccdf0',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
