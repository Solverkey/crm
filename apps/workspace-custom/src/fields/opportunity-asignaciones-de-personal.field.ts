import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '4820b954-78ff-4020-a253-4439abe4d7b2',
  type: FieldType.RELATION,
  name: 'asignacionesDePersonal',
  label: 'Asignaciones de personal',
  description: 'Opportunities Personal de la orden',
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
  relationTargetFieldMetadataUniversalIdentifier: '5c96b33b-d0d4-4274-b8e3-5ed22711cf89',
  relationTargetObjectMetadataUniversalIdentifier: '5f2dd65c-98e5-43e2-89be-78e411cd3ba9',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
