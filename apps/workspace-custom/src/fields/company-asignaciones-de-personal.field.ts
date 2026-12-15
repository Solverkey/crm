import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '27d246dd-0bfd-4644-9ccb-e919737586e1',
  type: FieldType.RELATION,
  name: 'asignacionesDePersonal',
  label: 'Asignaciones de personal',
  description: 'Companies Personal de la orden',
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
  relationTargetFieldMetadataUniversalIdentifier: 'f7647ce6-53ae-4f62-8842-0688cf61edb6',
  relationTargetObjectMetadataUniversalIdentifier: '5f2dd65c-98e5-43e2-89be-78e411cd3ba9',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
