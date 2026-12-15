import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '0cc4d64c-c5d6-4a54-a3eb-a056505c0678',
  type: FieldType.RELATION,
  name: 'hitosDeFacturacion',
  label: 'Hitos de facturación',
  description: 'People Hito de facturación',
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
  relationTargetFieldMetadataUniversalIdentifier: '86b8d98e-76e8-4962-85fd-8329212f0216',
  relationTargetObjectMetadataUniversalIdentifier: '28c125be-9e01-4135-9792-ee5405bfb012',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
