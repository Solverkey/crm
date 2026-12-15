import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'f1f367ee-a05a-4f45-8582-8c2477ee7fb0',
  type: FieldType.RELATION,
  name: 'costesDeProveedor',
  label: 'Costes de proveedor',
  description: 'Opportunities Coste de proveedor',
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
  relationTargetFieldMetadataUniversalIdentifier: 'e1e16fad-334d-40de-80d1-582063d6ddce',
  relationTargetObjectMetadataUniversalIdentifier: '7aa9248d-9ca5-4c39-a4df-4cb7ae94b7b3',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
