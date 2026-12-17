import { defineLogicFunction } from 'twenty-sdk/define';
import type { DatabaseEventPayload, ObjectRecordCreateEvent } from 'twenty-sdk/logic-function';

import { FN, OBJ } from 'src/constants/ids';
import { queueTicketNotification } from 'src/lib/notify';
import { getRecord, relationId, updateRecord } from 'src/lib/twenty';

type Row = Record<string, any>;

// Efectos de un seguimiento nuevo sobre su ticket (como en GLPI):
// - Respuesta al cliente de un técnico: primera respuesta (SLA), pasa a «En curso»
//   y se avisa al solicitante por SKAI.
// - Solución: rellena la solución y marca el ticket como resuelto.
// - Mensaje del cliente: si estaba esperándole o resuelto, vuelve a «En curso».
const handler = async (event: DatabaseEventPayload<ObjectRecordCreateEvent<Row>>) => {
  const followup = event.properties.after;
  const ticketId = relationId(followup, 'ticket');
  if (!ticketId) return { skipped: 'sin ticket' };

  const ticket = await getRecord<Row>('tickets', ticketId);
  if (!ticket) return { skipped: 'ticket no encontrado' };

  const patch: Record<string, unknown> = {};
  const now = new Date().toISOString();

  switch (followup.kind) {
    case 'PUBLIC_REPLY': {
      if (!ticket.firstResponseAt) patch.firstResponseAt = now;
      if (['NEW', 'ASSIGNED'].includes(ticket.status)) patch.status = 'IN_PROGRESS';
      const messages = await queueTicketNotification({
        ticket,
        purpose: 'TICKET_REPLY',
        subject: `${ticket.reference ?? 'Ticket'}: respuesta`,
        body: `Sobre tu solicitud ${ticket.reference ?? ''} («${ticket.name ?? ''}»): ${String(
          followup.body ?? '',
        ).slice(0, 900)}`,
      });
      if (messages?.some((m: any) => m?.status === 'SEND')) {
        await updateRecord('ticketFollowups', followup.id, { notifiedAt: now });
      }
      break;
    }
    case 'SOLUTION': {
      if (!ticket.firstResponseAt) patch.firstResponseAt = now;
      if (followup.body) patch.resolution = followup.body;
      if (!['RESOLVED', 'CLOSED'].includes(ticket.status)) patch.status = 'RESOLVED';
      break;
    }
    case 'CUSTOMER_MESSAGE': {
      if (['WAITING_CUSTOMER', 'RESOLVED'].includes(ticket.status)) {
        patch.status = 'IN_PROGRESS';
      }
      break;
    }
    default:
      break;
  }

  if (Object.keys(patch).length > 0) {
    await updateRecord('tickets', ticketId, patch);
  }
  return { ticketId, patch };
};

export default defineLogicFunction({
  universalIdentifier: FN.FOLLOWUP_AUTOMATION,
  name: 'followup-automation',
  description: 'Aplica al ticket los efectos de cada seguimiento nuevo (primera respuesta, solución, reapertura) y avisa al cliente.',
  timeoutSeconds: 20,
  handler,
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: OBJ.FOLLOWUP,
    action: 'created',
  },
});
