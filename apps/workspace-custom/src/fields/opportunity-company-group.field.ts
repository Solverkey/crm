import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '833f602c-3bda-447e-92a9-6f9fc7a31f0f',
  type: FieldType.SELECT,
  name: 'companyGroup',
  label: 'Empresa del grupo',
  options: [
    {
      id: 'b196a9dd-7961-4411-90c9-e1a47724c452',
      value: 'IR_SOLUCIONES',
      label: 'IR Soluciones',
      position: 0,
      color: 'blue',
    },
    {
      id: '9934f2ed-b9e4-4e51-8bf5-6780d75616c7',
      value: 'SOLVERKEY',
      label: 'Solverkey',
      position: 1,
      color: 'orange',
    },
  ],
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-9549-49dd-b2b2-883999db8938',
  universalSettings: null,
  formula: null,
});
