import {
  defineObject,
  ObjectOpenRecordIn,
  FieldType,
  NumberDataType,
  OnDeleteAction,
  RelationType,
} from 'twenty-sdk/define';

import { FOLLOWUP_F, OBJ, TICKET_F } from 'src/constants/ids';
import { selectOptions } from 'src/utils/select-options';

export default defineObject({
  universalIdentifier: OBJ.FOLLOWUP,
  nameSingular: 'ticketFollowup',
  namePlural: 'ticketFollowups',
  labelSingular: 'Seguimiento',
  labelPlural: 'Seguimientos',
  description:
    'Conversación y trabajo de un ticket: respuestas al cliente, notas internas, mensajes que llegan por SKAI y la solución.',
  icon: 'IconMessages',
  // Se abre en el panel lateral: se consulta desde la tabla de su ficha madre.
  openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  color: 'blue',
  fields: [
    {
      universalIdentifier: FOLLOWUP_F.BODY,
      name: 'body',
      type: FieldType.TEXT,
      universalSettings: { displayedMaxRows: 12 },
      label: 'Contenido',
      icon: 'IconAlignLeft',
      isSearchable: true,
    },
    {
      universalIdentifier: FOLLOWUP_F.KIND,
      name: 'kind',
      type: FieldType.SELECT,
      label: 'Tipo',
      description:
        'Respuesta al cliente: se le envía por SKAI si el ticket tiene el aviso activo. Solución: rellena la solución del ticket y lo marca como resuelto.',
      icon: 'IconCategory',
      defaultValue: "'INTERNAL_NOTE'",
      options: selectOptions([
        ['PUBLIC_REPLY', 'Respuesta al cliente', 'blue'],
        ['INTERNAL_NOTE', 'Nota interna', 'gray'],
        ['CUSTOMER_MESSAGE', 'Mensaje del cliente', 'amber'],
        ['SOLUTION', 'Solución', 'green'],
        ['SYSTEM', 'Sistema', 'turquoise'],
      ]),
    },
    {
      universalIdentifier: FOLLOWUP_F.SOURCE,
      name: 'source',
      type: FieldType.SELECT,
      label: 'Origen',
      icon: 'IconUserQuestion',
      defaultValue: "'AGENT'",
      options: selectOptions([
        ['AGENT', 'Técnico', 'blue'],
        ['CUSTOMER', 'Cliente', 'amber'],
        ['SKAI', 'Agente SKAI', 'purple'],
        ['SYSTEM', 'Sistema', 'gray'],
      ]),
    },
    {
      universalIdentifier: FOLLOWUP_F.TIME_SPENT,
      name: 'timeSpentMinutes',
      type: FieldType.NUMBER,
      label: 'Tiempo dedicado (min)',
      icon: 'IconClock',
      universalSettings: { dataType: NumberDataType.INT, decimals: 0 },
    },
    {
      universalIdentifier: FOLLOWUP_F.NOTIFIED,
      name: 'notifiedAt',
      type: FieldType.DATE_TIME,
      label: 'Avisado al cliente el',
      description: 'Cuándo salió el aviso por SKAI (vacío si no se avisó).',
      icon: 'IconSend',
    },
    {
      universalIdentifier: FOLLOWUP_F.TICKET,
      name: 'ticket',
      type: FieldType.RELATION,
      label: 'Ticket',
      icon: 'IconLifebuoy',
      relationTargetObjectMetadataUniversalIdentifier: OBJ.TICKET,
      relationTargetFieldMetadataUniversalIdentifier: TICKET_F.FOLLOWUPS,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.CASCADE,
      },
    },
  ],
});
