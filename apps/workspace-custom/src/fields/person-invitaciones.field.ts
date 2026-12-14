import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '5da46294-918d-4806-ac64-31e10d0eabcd',
  type: FieldType.RELATION,
  name: 'invitaciones',
  label: 'Invitaciones',
  description: 'People Invitación',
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
  relationTargetFieldMetadataUniversalIdentifier: '712e3746-090d-4aa7-90e5-2e0354791fa6',
  relationTargetObjectMetadataUniversalIdentifier: '28e6b8b7-7dcd-4b51-b582-df716180b58d',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
