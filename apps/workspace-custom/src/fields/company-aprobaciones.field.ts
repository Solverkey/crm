import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'e7c38d8c-90f5-4294-9a6a-d0620e57ec40',
  type: FieldType.RELATION,
  name: 'aprobaciones',
  label: 'Aprobaciones',
  description: 'Companies Aprobación',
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
  relationTargetFieldMetadataUniversalIdentifier: '5e922f5b-0e66-4f46-b80f-276b5e96d7b1',
  relationTargetObjectMetadataUniversalIdentifier: '72049aed-4a6b-4883-81ed-709d55681545',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
