import { defineLogicFunction } from 'twenty-sdk/define';

import { inheritRelations } from 'src/lib/inherit';

// Costes de proveedor: hereda cuenta, contacto, oportunidad, presupuesto y pedido de sus padres.
export default defineLogicFunction({
  universalIdentifier: '4b6a8b12-04b5-4782-b3ee-82ce57a84230',
  name: 'inherit-supplier-cost',
  description: 'Costes de proveedor: rellena la cuenta (y demás relaciones vacías) a partir de sus registros padre.',
  timeoutSeconds: 20,
  handler: (event: any) => inheritRelations('supplierCosts', event),
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: '7aa9248d-9ca5-4c39-a4df-4cb7ae94b7b3',
    action: '*',
  },
});
