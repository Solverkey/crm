import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '20c6b898-5ff2-496a-b186-1053c8a270c1',
  type: FieldType.RELATION,
  name: 'reunionesPropietario',
  label: 'Reuniones (propietario)',
  description: 'WorkspaceMembers Reunión',
  icon: 'IconCalendarEvent',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-3319-4234-a34c-82d5c0e881a6',
  relationTargetFieldMetadataUniversalIdentifier: 'e5c7143c-7d67-424b-9935-e77753ba2032',
  relationTargetObjectMetadataUniversalIdentifier: 'cd4788e3-fbcb-4deb-a794-c5ffd8218a96',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
