import { defineField, FieldType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';

import { TASK_F } from 'src/constants/ids';

export default defineField({
  universalIdentifier: TASK_F.RESOLUTION,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.task.universalIdentifier,
  type: FieldType.TEXT,
  name: 'resolution',
  label: 'Solución',
  description:
    'Cómo se ha resuelto. En las tareas de ticket pasa a la solución del ticket y se le envía al cliente.',
  icon: 'IconCircleCheck',
  universalSettings: { displayedMaxRows: 8 },
});
