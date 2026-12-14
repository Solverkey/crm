import { defineLogicFunction } from 'twenty-sdk/define';

import { inheritRelations } from 'src/lib/inherit';

// Líneas DDI: hereda cuenta, contacto, oportunidad, presupuesto y pedido de sus padres.
export default defineLogicFunction({
  universalIdentifier: 'c05040f3-5ba0-463b-98a5-2e8d7be5f94c',
  name: 'inherit-ddi-line',
  description: 'Líneas DDI: rellena la cuenta (y demás relaciones vacías) a partir de sus registros padre.',
  timeoutSeconds: 20,
  handler: (event: any) => inheritRelations('ddiLines', event),
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: '53ebe48a-c424-4dad-9ec4-86fd54c4d656',
    action: '*',
  },
});
