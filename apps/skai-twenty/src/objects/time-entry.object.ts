import {
  defineObject,
  FieldType,
  NumberDataType,
  ObjectOpenRecordIn,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { OBJ, REV, TASK_F, TICKET_F, TIME_F } from 'src/constants/ids';
import { selectOptions } from 'src/utils/select-options';

// Una imputación de horas: un tramo de trabajo de un técnico en una tarea,
// medido con el cronómetro (play/pausa) o apuntado a mano. El ticket y la
// empresa los rellena la app a partir de la tarea, para poder sacar el tiempo
// por ticket, técnico, empresa y fechas.
export default defineObject({
  universalIdentifier: OBJ.TIME_ENTRY,
  nameSingular: 'timeEntry',
  namePlural: 'timeEntries',
  labelSingular: 'Imputación de horas',
  labelPlural: 'Imputaciones de horas',
  description:
    'Tiempo dedicado a una tarea por un técnico (cronómetro o manual). Base del informe de horas por ticket, técnico y empresa.',
  icon: 'IconClockPlay',
  openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  color: 'green',
  isSearchable: false,
  fields: [
    {
      universalIdentifier: TIME_F.STARTED_AT,
      name: 'startedAt',
      type: FieldType.DATE_TIME,
      label: 'Inicio',
      description: 'Cuándo empezó el trabajo. Es la fecha que cuenta en los informes.',
      icon: 'IconPlayerPlay',
    },
    {
      universalIdentifier: TIME_F.ENDED_AT,
      name: 'endedAt',
      type: FieldType.DATE_TIME,
      label: 'Fin',
      description: 'Vacío mientras el cronómetro sigue en marcha.',
      icon: 'IconPlayerStop',
    },
    {
      universalIdentifier: TIME_F.MINUTES,
      name: 'minutes',
      type: FieldType.NUMBER,
      label: 'Minutos',
      description: 'Duración. En las del cronómetro se calcula con el inicio y el fin.',
      icon: 'IconClock',
      universalSettings: { dataType: NumberDataType.INT, decimals: 0 },
    },
    {
      universalIdentifier: TIME_F.HOURS,
      name: 'hours',
      type: FieldType.NUMBER,
      label: 'Horas',
      description: 'Los minutos en horas (2 decimales). Lo calcula la app.',
      icon: 'IconHourglass',
      universalSettings: { dataType: NumberDataType.FLOAT, decimals: 2 },
      disabledFieldPermissionActions: ['canUpdateFieldValue'],
    },
    {
      universalIdentifier: TIME_F.IS_RUNNING,
      name: 'isRunning',
      type: FieldType.BOOLEAN,
      label: 'En marcha',
      icon: 'IconPlayerRecord',
      defaultValue: false,
      disabledFieldPermissionActions: ['canUpdateFieldValue'],
    },
    {
      universalIdentifier: TIME_F.SOURCE,
      name: 'source',
      type: FieldType.SELECT,
      label: 'Origen',
      icon: 'IconHandClick',
      defaultValue: "'MANUAL'",
      options: selectOptions([
        ['TIMER', 'Cronómetro', 'green'],
        ['MANUAL', 'Manual', 'blue'],
      ]),
    },
    {
      universalIdentifier: TIME_F.TASK,
      name: 'task',
      type: FieldType.RELATION,
      label: 'Tarea',
      icon: 'IconCheckbox',
      relationTargetObjectMetadataUniversalIdentifier:
        STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.task.universalIdentifier,
      relationTargetFieldMetadataUniversalIdentifier: TASK_F.TIME_ENTRIES,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
      },
    },
    {
      universalIdentifier: TIME_F.TICKET,
      name: 'ticket',
      type: FieldType.RELATION,
      label: 'Ticket',
      icon: 'IconLifebuoy',
      relationTargetObjectMetadataUniversalIdentifier: OBJ.TICKET,
      relationTargetFieldMetadataUniversalIdentifier: TICKET_F.TIME_ENTRIES,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
      },
    },
    {
      universalIdentifier: TIME_F.COMPANY,
      name: 'company',
      type: FieldType.RELATION,
      label: 'Empresa',
      icon: 'IconBuildingSkyscraper',
      relationTargetObjectMetadataUniversalIdentifier:
        STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
      relationTargetFieldMetadataUniversalIdentifier: REV.COMPANY_TIME_ENTRIES,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
      },
    },
    {
      universalIdentifier: TIME_F.TECHNICIAN,
      name: 'technician',
      type: FieldType.RELATION,
      label: 'Técnico',
      icon: 'IconUser',
      relationTargetObjectMetadataUniversalIdentifier:
        STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier,
      relationTargetFieldMetadataUniversalIdentifier: REV.MEMBER_TIME_ENTRIES,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
      },
    },
  ],
});
