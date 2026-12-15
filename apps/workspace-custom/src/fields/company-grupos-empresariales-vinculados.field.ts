import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '91b20ba8-5b15-4556-b015-631f7891c4fc',
  type: FieldType.RELATION,
  name: 'gruposEmpresarialesVinculados',
  label: 'Grupos empresariales vinculados',
  description: 'Companies Grupo empresarial',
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
  relationTargetFieldMetadataUniversalIdentifier: '27215775-b5ab-49d1-be21-c96e00cf7eb3',
  relationTargetObjectMetadataUniversalIdentifier: '85260a65-a721-4a86-802a-084cdc045db9',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
