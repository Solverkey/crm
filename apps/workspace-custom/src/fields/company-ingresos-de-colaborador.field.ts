import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'a50f36da-5586-41f5-9d30-a67a5cc2dc54',
  type: FieldType.RELATION,
  name: 'ingresosDeColaborador',
  label: 'Ingresos de colaborador',
  description: 'Companies Ingreso de colaborador',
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
  relationTargetFieldMetadataUniversalIdentifier: '66dcb7af-76a5-46e0-9f81-6ddca127b661',
  relationTargetObjectMetadataUniversalIdentifier: 'af386135-d7bc-452d-bdec-eda393f189d6',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
