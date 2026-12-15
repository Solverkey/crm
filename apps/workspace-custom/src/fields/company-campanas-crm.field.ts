import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '022a1240-f67e-492b-ab7d-86df98f4a80d',
  type: FieldType.RELATION,
  name: 'campanasCrm',
  label: 'Campañas CRM',
  description: 'Companies Campaña',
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
  relationTargetFieldMetadataUniversalIdentifier: '86111c45-7344-470d-81aa-118faebb594d',
  relationTargetObjectMetadataUniversalIdentifier: 'f1ecbad1-1cc3-48b7-96f2-21f41a11d60f',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
