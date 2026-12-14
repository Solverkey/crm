import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'f83e8c77-9386-4bd0-a7f3-30ab906ee10d',
  type: FieldType.RELATION,
  name: 'proyectos',
  label: 'Proyectos',
  description: 'People Proyecto',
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
  relationTargetFieldMetadataUniversalIdentifier: '063cc048-4786-472b-8958-31cb3cd3871f',
  relationTargetObjectMetadataUniversalIdentifier: 'd50fb14f-8cf1-4c76-8d06-011a07257840',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
