import { defineLogicFunction } from 'twenty-sdk/define';

import { inheritRelations } from 'src/lib/inherit';

// Hitos de facturación: hereda cuenta, contacto, oportunidad, presupuesto y pedido de sus padres.
export default defineLogicFunction({
  universalIdentifier: '8316cf8d-dd0d-41f4-b8ec-e0e116da9762',
  name: 'inherit-billing-milestone',
  description: 'Hitos de facturación: rellena la cuenta (y demás relaciones vacías) a partir de sus registros padre.',
  timeoutSeconds: 20,
  handler: (event: any) => inheritRelations('billingMilestones', event),
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: '28c125be-9e01-4135-9792-ee5405bfb012',
    action: '*',
  },
});
