import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '33a3e50b-7c8d-4d3d-a3d2-feb091f94d69',
  type: FieldType.RELATION,
  name: 'mensajesDelCaso',
  label: 'Mensajes del ticket',
  description: 'Opportunities Mensaje',
  icon: 'IconMessage',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-9549-49dd-b2b2-883999db8938',
  relationTargetFieldMetadataUniversalIdentifier: 'b8fe7eb2-59cf-4cb9-b314-3cb35bad738f',
  relationTargetObjectMetadataUniversalIdentifier: '685079e6-cca7-4393-aa70-a20d9cd79610',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
