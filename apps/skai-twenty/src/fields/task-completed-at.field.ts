import { defineField, FieldType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';

import { TASK_F } from 'src/constants/ids';

export default defineField({
  universalIdentifier: TASK_F.COMPLETED_AT,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.task.universalIdentifier,
  type: FieldType.DATE_TIME,
  name: 'completedAt',
  label: 'Completada el',
  icon: 'IconCalendarCheck',
});
