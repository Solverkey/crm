import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { OBJ, REV, TASK_TECH_F } from 'src/constants/ids';

export default defineField({
  universalIdentifier: REV.MEMBER_SUPPORT_TASKS,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier,
  type: FieldType.RELATION,
  name: 'supportTasks',
  label: 'Tareas de soporte',
  icon: 'IconCheckbox',
  relationTargetObjectMetadataUniversalIdentifier: OBJ.TASK_TECHNICIAN,
  relationTargetFieldMetadataUniversalIdentifier: TASK_TECH_F.MEMBER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY, junctionTargetFieldUniversalIdentifier: TASK_TECH_F.TASK },
});
