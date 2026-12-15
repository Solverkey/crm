import { defineLogicFunction } from 'twenty-sdk/define';

import { inheritRelations } from 'src/lib/inherit';

// Reuniones: hereda cuenta, contacto, oportunidad, presupuesto y pedido de sus padres.
export default defineLogicFunction({
  universalIdentifier: 'f42fca3f-f88d-498b-ac49-45d2715c7f83',
  name: 'inherit-meeting',
  description: 'Reuniones: rellena la cuenta (y demás relaciones vacías) a partir de sus registros padre.',
  timeoutSeconds: 20,
  handler: (event: any) => inheritRelations('meetings', event),
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: 'cd4788e3-fbcb-4deb-a794-c5ffd8218a96',
    action: '*',
  },
});
