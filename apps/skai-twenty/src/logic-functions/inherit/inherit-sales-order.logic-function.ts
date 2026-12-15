import { defineLogicFunction } from 'twenty-sdk/define';

import { inheritRelations } from 'src/lib/inherit';

// Pedidos de venta: hereda cuenta, contacto, oportunidad, presupuesto y pedido de sus padres.
export default defineLogicFunction({
  universalIdentifier: '27539da2-b821-4916-a209-90717be0ca2e',
  name: 'inherit-sales-order',
  description: 'Pedidos de venta: rellena la cuenta (y demás relaciones vacías) a partir de sus registros padre.',
  timeoutSeconds: 20,
  handler: (event: any) => inheritRelations('salesOrders', event),
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: 'd1d0f6ab-9e49-4fda-bd90-8bd812d312f9',
    action: '*',
  },
});
