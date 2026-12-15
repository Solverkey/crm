import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '1edabb60-848c-47a6-9f76-e920af326775',
  type: FieldType.RELATION,
  name: 'reuniones',
  label: 'Reuniones',
  description: 'People Reunión',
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
  relationTargetFieldMetadataUniversalIdentifier: '44cd58d2-38ee-497b-bf4b-839a908392d2',
  relationTargetObjectMetadataUniversalIdentifier: 'cd4788e3-fbcb-4deb-a794-c5ffd8218a96',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
