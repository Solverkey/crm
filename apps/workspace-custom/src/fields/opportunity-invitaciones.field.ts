import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'a43abcdf-296b-4e4a-a2dc-ba20c5e9428d',
  type: FieldType.RELATION,
  name: 'invitaciones',
  label: 'Invitaciones',
  description: 'Opportunities Invitación',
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
  relationTargetFieldMetadataUniversalIdentifier: '1f2a3247-55cb-41e3-8473-18e20e6feae8',
  relationTargetObjectMetadataUniversalIdentifier: '28e6b8b7-7dcd-4b51-b582-df716180b58d',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
