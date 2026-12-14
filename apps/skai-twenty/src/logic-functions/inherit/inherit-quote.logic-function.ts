import { defineLogicFunction } from 'twenty-sdk/define';

import { inheritRelations } from 'src/lib/inherit';

// Presupuestos: hereda cuenta, contacto, oportunidad, presupuesto y pedido de sus padres.
export default defineLogicFunction({
  universalIdentifier: 'db11c157-03a6-4b3c-93c8-0e9e48bd5ebe',
  name: 'inherit-quote',
  description: 'Presupuestos: rellena la cuenta (y demás relaciones vacías) a partir de sus registros padre.',
  timeoutSeconds: 20,
  handler: (event: any) => inheritRelations('quotes', event),
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: '1956efb6-0e83-4f4e-9081-deb7ac8b0699',
    action: '*',
  },
});
