import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { REV, TASK_F } from 'src/constants/ids';

export default defineField({
  universalIdentifier: REV.MEMBER_COMPLETED_TASKS,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier,
  type: FieldType.RELATION,
  name: 'completedTasks',
  label: 'Tareas completadas',
  icon: 'IconChecks',
  relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.task.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: TASK_F.COMPLETED_BY,
  universalSettings: { relationType: RelationType.ONE_TO_MANY },
});
