import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '0ce8e83e-c4b4-4c14-b1f9-daffa4771554',
  type: FieldType.RELATION,
  name: 'reuniones',
  label: 'Reuniones',
  description: 'Opportunities Reunión',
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
  relationTargetFieldMetadataUniversalIdentifier: 'e3451299-592f-43b1-a6cc-43b5bb3798e7',
  relationTargetObjectMetadataUniversalIdentifier: 'cd4788e3-fbcb-4deb-a794-c5ffd8218a96',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
