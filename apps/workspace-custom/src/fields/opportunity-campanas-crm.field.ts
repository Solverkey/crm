import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '4be66548-89ac-42e1-8545-835a8118f761',
  type: FieldType.RELATION,
  name: 'campanasCrm',
  label: 'Campañas CRM',
  description: 'Opportunities Campaña',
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
  relationTargetFieldMetadataUniversalIdentifier: 'f18ee2f2-e3e5-41a7-861d-63e0fbe26e53',
  relationTargetObjectMetadataUniversalIdentifier: 'f1ecbad1-1cc3-48b7-96f2-21f41a11d60f',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
