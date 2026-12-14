import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { OBJ, TASK_F, TASK_TECH_F } from 'src/constants/ids';

// Varios técnicos por tarea (a través de la tabla intermedia «Técnico de tarea»).
export default defineField({
  universalIdentifier: TASK_F.TECHNICIANS,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.task.universalIdentifier,
  type: FieldType.RELATION,
  name: 'technicians',
  label: 'Técnicos',
  description: 'Quiénes pueden hacer la tarea. La completa cualquiera de ellos.',
  icon: 'IconUsers',
  relationTargetObjectMetadataUniversalIdentifier: OBJ.TASK_TECHNICIAN,
  relationTargetFieldMetadataUniversalIdentifier: TASK_TECH_F.TASK,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
    junctionTargetFieldUniversalIdentifier: TASK_TECH_F.MEMBER,
  },
});
