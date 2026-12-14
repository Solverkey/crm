import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'de94b191-bd5f-4ffd-8a4a-2e3613c184c5',
  type: FieldType.RELATION,
  name: 'campanasCrm',
  label: 'Campañas CRM',
  description: 'People Campaña',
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
  relationTargetFieldMetadataUniversalIdentifier: 'a12a2b37-80bc-4d6d-90b4-4773ac0b4455',
  relationTargetObjectMetadataUniversalIdentifier: 'f1ecbad1-1cc3-48b7-96f2-21f41a11d60f',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
