import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'e9275dde-286b-4b75-a545-c233c14959eb',
  type: FieldType.CURRENCY,
  name: 'oneOffAmount',
  label: 'Importe puntual',
  icon: 'IconCurrencyEuro',
  options: null,
  defaultValue: {
    amountMicros: null,
    currencyCode: '\'EUR\'',
  },
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-9549-49dd-b2b2-883999db8938',
  universalSettings: {
    format: 'full',
    decimals: 2,
  },
  formula: null,
});
