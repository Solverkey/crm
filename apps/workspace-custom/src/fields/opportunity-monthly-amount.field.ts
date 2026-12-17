import { defineField, FieldType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: 'a5facb3f-ccea-4655-8447-68bf1e35f36e',
  type: FieldType.CURRENCY,
  name: 'monthlyAmount',
  label: 'Importe mensual',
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
