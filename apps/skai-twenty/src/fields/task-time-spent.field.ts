import {
  defineField,
  FieldType,
  NumberDataType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { TASK_F } from 'src/constants/ids';

// Suma de las imputaciones cerradas de la tarea. La mantiene la app.
export default defineField({
  universalIdentifier: TASK_F.TIME_SPENT_HOURS,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.task.universalIdentifier,
  type: FieldType.NUMBER,
  name: 'timeSpentHours',
  label: 'Horas imputadas',
  description: 'Suma de las imputaciones de horas de la tarea. Se calcula sola.',
  icon: 'IconHourglass',
  universalSettings: { dataType: NumberDataType.FLOAT, decimals: 2 },
  disabledFieldPermissionActions: ['canUpdateFieldValue'],
});
