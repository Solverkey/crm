import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '396be4fb-bb44-4602-8e1e-399b80b8062b',
  type: FieldType.RELATION,
  name: 'activos',
  label: 'Activos',
  description: 'Companies Activo',
  icon: 'IconBuildingSkyscraper',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
  relationTargetFieldMetadataUniversalIdentifier: 'd73afb36-f952-441c-97d8-59a0f549981c',
  relationTargetObjectMetadataUniversalIdentifier: 'a5eeeea6-8a89-49a2-846e-337e9d34f903',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
