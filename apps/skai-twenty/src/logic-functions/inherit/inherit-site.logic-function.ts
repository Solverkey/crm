import { defineLogicFunction } from 'twenty-sdk/define';

import { inheritRelations } from 'src/lib/inherit';

// Sedes: hereda cuenta, contacto, oportunidad, presupuesto y pedido de sus padres.
export default defineLogicFunction({
  universalIdentifier: '908b6638-6511-4b9f-93a7-6838f7ea6029',
  name: 'inherit-site',
  description: 'Sedes: rellena la cuenta (y demás relaciones vacías) a partir de sus registros padre.',
  timeoutSeconds: 20,
  handler: (event: any) => inheritRelations('sites', event),
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: '6730dd0d-3cde-45bd-a928-c643485ccdf0',
    action: '*',
  },
});
