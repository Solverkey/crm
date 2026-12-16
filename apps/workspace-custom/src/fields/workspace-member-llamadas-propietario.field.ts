import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '0604e109-ce0e-4299-9740-3d942e64b590',
  type: FieldType.RELATION,
  name: 'llamadasPropietario',
  label: 'Llamadas (propietario)',
  description: 'WorkspaceMembers Llamada',
  icon: 'IconPhone',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-3319-4234-a34c-82d5c0e881a6',
  relationTargetFieldMetadataUniversalIdentifier: 'b03db1d5-7d9f-43de-ae26-16a639240c06',
  relationTargetObjectMetadataUniversalIdentifier: '22478f00-e7e3-44ce-83fb-cead91c0140f',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
