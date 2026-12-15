import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'c16f5548-cf52-4084-8fce-b093f34f5042',
  type: FieldType.RELATION,
  name: 'aprobaciones',
  label: 'Aprobaciones',
  description: 'People Aprobación',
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
  relationTargetFieldMetadataUniversalIdentifier: 'ee628c11-18c4-41ba-83dc-1d0ef42297f1',
  relationTargetObjectMetadataUniversalIdentifier: '72049aed-4a6b-4883-81ed-709d55681545',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
