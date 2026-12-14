import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '88e23873-a9d5-4d0f-aeb5-0ad7fb228491',
  type: FieldType.RELATION,
  name: 'ingresosDeColaborador',
  label: 'Ingresos de colaborador',
  description: 'People Ingreso de colaborador',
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
  relationTargetFieldMetadataUniversalIdentifier: '37758646-dbfa-4442-a392-38613b1ad776',
  relationTargetObjectMetadataUniversalIdentifier: 'af386135-d7bc-452d-bdec-eda393f189d6',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
