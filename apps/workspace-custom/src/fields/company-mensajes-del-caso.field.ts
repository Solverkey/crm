import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'b826326e-b8bb-4965-9835-52a5d401854c',
  type: FieldType.RELATION,
  name: 'mensajesDelCaso',
  label: 'Mensajes del ticket',
  description: 'Companies Mensaje',
  icon: 'IconMessage',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
  relationTargetFieldMetadataUniversalIdentifier: '5d09a89b-95f7-407c-bee3-02a977c10648',
  relationTargetObjectMetadataUniversalIdentifier: '685079e6-cca7-4393-aa70-a20d9cd79610',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
