import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '4a6ea8d1-597b-4b32-9f84-fe194b1950f9',
  type: FieldType.SELECT,
  name: 'companyGroup',
  label: 'Empresa del grupo',
  options: [
    {
      id: 'f1f4c16e-98d2-4efa-9106-6e1ea66fee65',
      value: 'IR_SOLUCIONES',
      label: 'IR Soluciones',
      position: 0,
      color: 'blue',
    },
    {
      id: 'ecea07d5-a1ca-47b1-8b35-838fc3024363',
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
  objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
  universalSettings: null,
  formula: null,
});
