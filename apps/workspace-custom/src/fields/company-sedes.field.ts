import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '62997b3e-6166-4058-8252-3ce29851a2dc',
  type: FieldType.RELATION,
  name: 'sedes',
  label: 'Sedes',
  description: 'Companies Sede',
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
  relationTargetFieldMetadataUniversalIdentifier: '82b05b32-d573-4ccb-bc7f-92d17541bdd9',
  relationTargetObjectMetadataUniversalIdentifier: '6730dd0d-3cde-45bd-a928-c643485ccdf0',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
