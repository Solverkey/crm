import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { OBJ, TASK_F, TICKET_F } from 'src/constants/ids';

// Ticket que resuelve la tarea. Vacío en las tareas normales.
export default defineField({
  universalIdentifier: TASK_F.TICKET,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.task.universalIdentifier,
  type: FieldType.RELATION,
  name: 'ticket',
  label: 'Ticket',
  description: 'Si está relleno, completar la tarea resuelve este ticket con la solución escrita en la tarea.',
  icon: 'IconLifebuoy',
  relationTargetObjectMetadataUniversalIdentifier: OBJ.TICKET,
  relationTargetFieldMetadataUniversalIdentifier: TICKET_F.TASKS,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
  },
});
