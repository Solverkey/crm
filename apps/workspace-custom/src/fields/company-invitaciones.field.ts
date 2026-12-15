import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'b03817de-cf25-4c42-82d7-6c6a71e95b60',
  type: FieldType.RELATION,
  name: 'invitaciones',
  label: 'Invitaciones',
  description: 'Companies Invitación',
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
  relationTargetFieldMetadataUniversalIdentifier: '67a17acc-fa49-4f22-9443-8e37a098ac2d',
  relationTargetObjectMetadataUniversalIdentifier: '28e6b8b7-7dcd-4b51-b582-df716180b58d',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
