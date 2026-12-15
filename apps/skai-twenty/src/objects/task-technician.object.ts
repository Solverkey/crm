import {
  defineObject,
  ObjectOpenRecordIn,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { OBJ, REV, TASK_F, TASK_TECH_F } from 'src/constants/ids';

// Tabla intermedia: técnicos a los que se ofrece una tarea. La completa uno
// cualquiera de ellos. En la tarea se ve como el campo «Técnicos».
export default defineObject({
  universalIdentifier: OBJ.TASK_TECHNICIAN,
  nameSingular: 'taskTechnician',
  namePlural: 'taskTechnicians',
  labelSingular: 'Técnico de tarea',
  labelPlural: 'Técnicos de tarea',
  description: 'Usuarios que pueden hacer una tarea; la completa cualquiera de ellos.',
  icon: 'IconUsers',
  // Se abre en el panel lateral: se consulta desde la tabla de su ficha madre.
  openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  color: 'gray',
  isSearchable: false,
  fields: [
    {
      universalIdentifier: TASK_TECH_F.TASK,
      name: 'task',
      type: FieldType.RELATION,
      label: 'Tarea',
      icon: 'IconCheckbox',
      relationTargetObjectMetadataUniversalIdentifier:
        STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.task.universalIdentifier,
      relationTargetFieldMetadataUniversalIdentifier: TASK_F.TECHNICIANS,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.CASCADE,
      },
    },
    {
      universalIdentifier: TASK_TECH_F.MEMBER,
      name: 'member',
      type: FieldType.RELATION,
      label: 'Técnico',
      icon: 'IconUser',
      relationTargetObjectMetadataUniversalIdentifier:
        STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier,
      relationTargetFieldMetadataUniversalIdentifier: REV.MEMBER_SUPPORT_TASKS,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.CASCADE,
      },
    },
  ],
});
