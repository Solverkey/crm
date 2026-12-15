import {
  defineValidationRule,
  ruleExpression,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { RULE, TASK_F } from 'src/constants/ids';

const { field, isEmpty, isNonEmptyString, notEq, or } = ruleExpression;

// Una tarea de ticket no se puede dar por hecha sin explicar cómo se resolvió:
// ese texto es la solución que recibe el cliente.
export default defineValidationRule({
  universalIdentifier: RULE.TASK_NEEDS_RESOLUTION,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.task.universalIdentifier,
  name: 'Tarea de ticket con solución',
  description: 'Para completar una tarea vinculada a un ticket hay que rellenar «Solución».',
  expression: or(
    notEq(field('status'), 'DONE'),
    isEmpty(field('ticket')),
    isNonEmptyString(field('resolution')),
  ),
  message: 'Escribe en «Solución» cómo lo has resuelto antes de marcar la tarea como hecha: se enviará al cliente.',
  errorFieldUniversalIdentifier: TASK_F.RESOLUTION,
});
