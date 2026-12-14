import { defineLogicFunction } from 'twenty-sdk/define';

import { inheritRelations } from 'src/lib/inherit';

// Aprobaciones: hereda cuenta, contacto, oportunidad, presupuesto y pedido de sus padres.
export default defineLogicFunction({
  universalIdentifier: '0fc6a7f5-82c9-4067-8630-a6ffd8c22711',
  name: 'inherit-approval',
  description: 'Aprobaciones: rellena la cuenta (y demás relaciones vacías) a partir de sus registros padre.',
  timeoutSeconds: 20,
  handler: (event: any) => inheritRelations('approvals', event),
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: '72049aed-4a6b-4883-81ed-709d55681545',
    action: '*',
  },
});
