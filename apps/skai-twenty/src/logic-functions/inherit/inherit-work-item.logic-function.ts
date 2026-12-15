import { defineLogicFunction } from 'twenty-sdk/define';

import { inheritRelations } from 'src/lib/inherit';

// Cola de trabajo: hereda cuenta, contacto, oportunidad, presupuesto y pedido de sus padres.
export default defineLogicFunction({
  universalIdentifier: 'd7c06d75-7540-4ee1-91a5-a361ec9b132b',
  name: 'inherit-work-item',
  description: 'Cola de trabajo: rellena la cuenta (y demás relaciones vacías) a partir de sus registros padre.',
  timeoutSeconds: 20,
  handler: (event: any) => inheritRelations('workItems', event),
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: 'd4b106a0-8b93-49e0-aa39-24bf7bb793a5',
    action: '*',
  },
});
