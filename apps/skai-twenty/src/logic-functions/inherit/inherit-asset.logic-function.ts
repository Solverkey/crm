import { defineLogicFunction } from 'twenty-sdk/define';

import { inheritRelations } from 'src/lib/inherit';

// Activos: hereda cuenta, contacto, oportunidad, presupuesto y pedido de sus padres.
export default defineLogicFunction({
  universalIdentifier: '6e2d3fe6-f7c5-42ad-8a15-80392b67c888',
  name: 'inherit-asset',
  description: 'Activos: rellena la cuenta (y demás relaciones vacías) a partir de sus registros padre.',
  timeoutSeconds: 20,
  handler: (event: any) => inheritRelations('assets', event),
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: 'a5eeeea6-8a89-49a2-846e-337e9d34f903',
    action: '*',
  },
});
