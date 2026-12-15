import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '1586fd7d-5698-4b3b-bf41-e7801b50dd46',
  type: FieldType.RELATION,
  name: 'reuniones',
  label: 'Reuniones',
  description: 'Companies Reunión',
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
  relationTargetFieldMetadataUniversalIdentifier: '905d73ff-e94c-4df4-94f6-6dd36d9676d1',
  relationTargetObjectMetadataUniversalIdentifier: 'cd4788e3-fbcb-4deb-a794-c5ffd8218a96',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
