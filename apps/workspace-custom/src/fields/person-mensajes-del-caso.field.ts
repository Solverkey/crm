import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '4e1c1c33-8de7-4c0a-815a-301e2cd3a604',
  type: FieldType.RELATION,
  name: 'mensajesDelCaso',
  label: 'Mensajes del ticket',
  description: 'People Mensaje',
  icon: 'IconMessage',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
  relationTargetFieldMetadataUniversalIdentifier: '52256fcf-2aed-49a5-9473-0cf9f3f66040',
  relationTargetObjectMetadataUniversalIdentifier: '685079e6-cca7-4393-aa70-a20d9cd79610',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
