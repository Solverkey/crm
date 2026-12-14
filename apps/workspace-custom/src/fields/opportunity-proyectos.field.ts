import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '4ec87361-43fd-43ce-a76a-cf5717e1e7b0',
  type: FieldType.RELATION,
  name: 'proyectos',
  label: 'Proyectos',
  description: 'Opportunities Proyecto',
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
  relationTargetFieldMetadataUniversalIdentifier: '3e3f89a8-b39e-40db-b9e8-b8be7839348e',
  relationTargetObjectMetadataUniversalIdentifier: 'd50fb14f-8cf1-4c76-8d06-011a07257840',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
