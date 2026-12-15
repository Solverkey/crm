import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '1a1941f2-0407-4569-b7a3-4ca1d51b7665',
  type: FieldType.RELATION,
  name: 'proyectos',
  label: 'Proyectos',
  description: 'Companies Proyecto',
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
  relationTargetFieldMetadataUniversalIdentifier: '399fe24a-c275-4777-a370-8177a9c10192',
  relationTargetObjectMetadataUniversalIdentifier: 'd50fb14f-8cf1-4c76-8d06-011a07257840',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
