import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'b087f4ec-d86f-4c48-b26b-12ec73fec6f0',
  type: FieldType.RELATION,
  name: 'asignacionesDePersonal',
  label: 'Asignaciones de personal',
  description: 'People Personal de la orden',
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
  relationTargetFieldMetadataUniversalIdentifier: '90bc2b85-2b3a-44f2-ada1-12bf644478f1',
  relationTargetObjectMetadataUniversalIdentifier: '5f2dd65c-98e5-43e2-89be-78e411cd3ba9',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
