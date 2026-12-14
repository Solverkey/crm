import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '49930f12-c552-441f-8cab-3c982df0ee8c',
  type: FieldType.RELATION,
  name: 'ingresosDeColaborador',
  label: 'Ingresos de colaborador',
  description: 'Opportunities Ingreso de colaborador',
  icon: 'IconTargetArrow',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-9549-49dd-b2b2-883999db8938',
  relationTargetFieldMetadataUniversalIdentifier: 'f9f487f7-2667-4097-9202-22ff8590ccaa',
  relationTargetObjectMetadataUniversalIdentifier: 'af386135-d7bc-452d-bdec-eda393f189d6',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
