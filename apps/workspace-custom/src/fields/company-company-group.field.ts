import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '5767ea80-178d-45b0-b708-ef9dabadd577',
  type: FieldType.SELECT,
  name: 'companyGroup',
  label: 'Empresa del grupo',
  options: [
    {
      id: 'aa822bca-7700-4c63-baf6-8a987b939065',
      value: 'IR_SOLUCIONES',
      label: 'IR Soluciones',
      position: 0,
      color: 'blue',
    },
    {
      id: '753ecfc4-ae2b-48de-b125-552a9dab894d',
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
  objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
  universalSettings: null,
  formula: null,
});
