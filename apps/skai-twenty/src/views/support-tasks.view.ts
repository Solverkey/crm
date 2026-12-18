import {
  defineView,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  ViewFilterOperand,
  ViewSortDirection,
  ViewType,
} from 'twenty-sdk/define';

import { TASK_F, VIEW } from 'src/constants/ids';

const TASK = STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.task;

// Tareas de resolución de tickets aún pendientes, por vencimiento del SLA.
// Las tareas normales siguen en el menú estándar «Tareas».
export default defineView({
  universalIdentifier: VIEW.SUPPORT_TASKS,
  name: 'Tareas de soporte pendientes',
  objectUniversalIdentifier: TASK.universalIdentifier,
  icon: 'IconCheckbox',
  position: 10,
  type: ViewType.TABLE,
  fields: [
    {
      universalIdentifier: '81f98e52-f447-499e-9e74-11cd69f7b3a8',
      fieldMetadataUniversalIdentifier: TASK.fields.title.universalIdentifier,
      position: 0,
      isVisible: true,
      size: 300,
    },
    {
      universalIdentifier: '07531977-2f82-42ac-aaae-debf731e770e',
      fieldMetadataUniversalIdentifier: TASK.fields.status.universalIdentifier,
      position: 1,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: 'c37fa474-f009-404e-b594-809a30f17b5d',
      fieldMetadataUniversalIdentifier: TASK_F.TECHNICIANS,
      position: 2,
      isVisible: true,
      size: 220,
    },
    {
      universalIdentifier: 'c42234f5-6f9c-4090-bc6c-31261a8313c5',
      fieldMetadataUniversalIdentifier: TASK.fields.assignee.universalIdentifier,
      position: 3,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: 'b77f0428-4429-4dac-bbbc-1653787cdd1f',
      fieldMetadataUniversalIdentifier: TASK.fields.dueAt.universalIdentifier,
      position: 4,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: '7cbe5c59-46b8-408b-8ce3-4a35e49bc79c',
      fieldMetadataUniversalIdentifier: TASK_F.TICKET,
      position: 5,
      isVisible: true,
      size: 200,
    },
    {
      universalIdentifier: '57c51091-561d-4af7-a84d-45d74b9bc4b9',
      fieldMetadataUniversalIdentifier: TASK_F.RESOLUTION,
      position: 6,
      isVisible: true,
      size: 260,
    },
  ],
  filters: [
    {
      universalIdentifier: '3aaf6fbb-7927-4556-8bb2-847cea3d02e2',
      fieldMetadataUniversalIdentifier: TASK_F.TICKET,
      operand: ViewFilterOperand.IS_NOT_EMPTY,
      value: '',
    },
    {
      universalIdentifier: '833224da-db02-4848-b019-fa2302ee550e',
      fieldMetadataUniversalIdentifier: TASK.fields.status.universalIdentifier,
      operand: ViewFilterOperand.IS,
      value: ['TODO', 'IN_PROGRESS', 'DONE'],
    },
  ],
  sorts: [
    {
      universalIdentifier: 'd1ee1709-528e-443b-a228-24f4521da631',
      fieldMetadataUniversalIdentifier: TASK.fields.dueAt.universalIdentifier,
      direction: ViewSortDirection.ASC,
    },
  ],
});
