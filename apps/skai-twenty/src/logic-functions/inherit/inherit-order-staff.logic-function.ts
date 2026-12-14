import { defineLogicFunction } from 'twenty-sdk/define';

import { inheritRelations } from 'src/lib/inherit';

// Personal asignado: hereda cuenta, contacto, oportunidad, presupuesto y pedido de sus padres.
export default defineLogicFunction({
  universalIdentifier: '1849b48f-7a90-4f20-b2c2-047e1cb985d4',
  name: 'inherit-order-staff',
  description: 'Personal asignado: rellena la cuenta (y demás relaciones vacías) a partir de sus registros padre.',
  timeoutSeconds: 20,
  handler: (event: any) => inheritRelations('orderStaffs', event),
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: '5f2dd65c-98e5-43e2-89be-78e411cd3ba9',
    action: '*',
  },
});
