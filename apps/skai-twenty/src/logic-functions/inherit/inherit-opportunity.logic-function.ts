import { defineLogicFunction } from 'twenty-sdk/define';

import { inheritRelations } from 'src/lib/inherit';

// Oportunidades: hereda cuenta, contacto, oportunidad, presupuesto y pedido de sus padres.
export default defineLogicFunction({
  universalIdentifier: '3faedf7f-75be-4e8b-81c8-512ac4dc0441',
  name: 'inherit-opportunity',
  description: 'Oportunidades: rellena la cuenta (y demás relaciones vacías) a partir de sus registros padre.',
  timeoutSeconds: 20,
  handler: (event: any) => inheritRelations('opportunities', event),
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: '20202020-9549-49dd-b2b2-883999db8938',
    action: '*',
  },
});
