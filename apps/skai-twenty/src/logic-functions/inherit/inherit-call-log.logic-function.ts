import { defineLogicFunction } from 'twenty-sdk/define';

import { inheritRelations } from 'src/lib/inherit';

// Llamadas: hereda cuenta, contacto, oportunidad, presupuesto y pedido de sus padres.
export default defineLogicFunction({
  universalIdentifier: 'dd9ef116-3d92-4456-b0bc-55a0d51596d4',
  name: 'inherit-call-log',
  description: 'Llamadas: rellena la cuenta (y demás relaciones vacías) a partir de sus registros padre.',
  timeoutSeconds: 20,
  handler: (event: any) => inheritRelations('callLogs', event),
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: '22478f00-e7e3-44ce-83fb-cead91c0140f',
    action: '*',
  },
});
