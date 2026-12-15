import { defineLogicFunction } from 'twenty-sdk/define';

import { inheritRelations } from 'src/lib/inherit';

// Ingresos de colaborador: hereda cuenta, contacto, oportunidad, presupuesto y pedido de sus padres.
export default defineLogicFunction({
  universalIdentifier: '76d77989-48af-40dd-8f6e-469038d29579',
  name: 'inherit-collaborator-revenue',
  description: 'Ingresos de colaborador: rellena la cuenta (y demás relaciones vacías) a partir de sus registros padre.',
  timeoutSeconds: 20,
  handler: (event: any) => inheritRelations('collaboratorRevenues', event),
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: 'af386135-d7bc-452d-bdec-eda393f189d6',
    action: '*',
  },
});
