import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'f62a6797-9c35-41af-ad99-be8640d856e9',
  type: FieldType.RELATION,
  name: 'gruposEmpresarialesVinculados',
  label: 'Grupos empresariales vinculados',
  description: 'Opportunities Grupo empresarial',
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
  relationTargetFieldMetadataUniversalIdentifier: 'b5397c45-bfa7-4115-a181-eff2e8f6abb0',
  relationTargetObjectMetadataUniversalIdentifier: '85260a65-a721-4a86-802a-084cdc045db9',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
