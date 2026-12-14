import { defineLogicFunction } from 'twenty-sdk/define';

import { inheritRelations } from 'src/lib/inherit';

// Proyectos: hereda cuenta, contacto, oportunidad, presupuesto y pedido de sus padres.
export default defineLogicFunction({
  universalIdentifier: '2ec15885-321b-4838-9bf5-a3960ba4051e',
  name: 'inherit-project',
  description: 'Proyectos: rellena la cuenta (y demás relaciones vacías) a partir de sus registros padre.',
  timeoutSeconds: 20,
  handler: (event: any) => inheritRelations('projects', event),
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: 'd50fb14f-8cf1-4c76-8d06-011a07257840',
    action: '*',
  },
});
