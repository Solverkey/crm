import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '8e530342-bdcc-4fb5-826e-e99c67b7bd59',
  type: FieldType.RELATION,
  name: 'aprobaciones',
  label: 'Aprobaciones',
  description: 'Opportunities Aprobación',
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
  relationTargetFieldMetadataUniversalIdentifier: '0ea5ecc9-7b67-444d-8ce6-a69df6249e63',
  relationTargetObjectMetadataUniversalIdentifier: '72049aed-4a6b-4883-81ed-709d55681545',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
