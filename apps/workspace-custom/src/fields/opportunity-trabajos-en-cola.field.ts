import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '2108b530-7e76-4566-9fa0-b5a35090cda8',
  type: FieldType.RELATION,
  name: 'trabajosEnCola',
  label: 'Trabajos en cola',
  description: 'Opportunities Trabajo en cola',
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
  relationTargetFieldMetadataUniversalIdentifier: 'd38c02eb-f0b9-4a73-8021-b91d98793ff5',
  relationTargetObjectMetadataUniversalIdentifier: 'd4b106a0-8b93-49e0-aa39-24bf7bb793a5',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
