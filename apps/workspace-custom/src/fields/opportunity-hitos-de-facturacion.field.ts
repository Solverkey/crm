import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '796cb6c4-a8fd-46d7-b745-c7d55a4239ea',
  type: FieldType.RELATION,
  name: 'hitosDeFacturacion',
  label: 'Hitos de facturación',
  description: 'Opportunities Hito de facturación',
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
  relationTargetFieldMetadataUniversalIdentifier: '3cf9a770-818d-4769-94e4-9e78f800f251',
  relationTargetObjectMetadataUniversalIdentifier: '28c125be-9e01-4135-9792-ee5405bfb012',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
