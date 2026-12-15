import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '42122501-1871-4621-8e7e-ac24ae180626',
  type: FieldType.RELATION,
  name: 'trabajosEnCola',
  label: 'Trabajos en cola',
  description: 'Companies Trabajo en cola',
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
  relationTargetFieldMetadataUniversalIdentifier: '306aa658-823b-4c32-bb90-a2b9fea7ffaf',
  relationTargetObjectMetadataUniversalIdentifier: 'd4b106a0-8b93-49e0-aa39-24bf7bb793a5',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
