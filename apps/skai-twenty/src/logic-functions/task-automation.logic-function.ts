import { defineLogicFunction, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';
import type { DatabaseEventPayload, ObjectRecordUpdateEvent } from 'twenty-sdk/logic-function';

import { FN } from 'src/constants/ids';
import { memberName, pickCompleter, taskTechnicianIds } from 'src/lib/support-tasks';
import { isOpenStatus } from 'src/lib/tickets';
import { createRecord, getRecord, relationId, updateRecord } from 'src/lib/twenty';

type Row = Record<string, any>;

// Tareas de resolución de tickets:
// - En curso: quien la empieza se la queda (asignado de la tarea y, si no tenía, del ticket).
// - Hecha: queda registrado quién y cuándo; el ticket pasa a «Resuelto por» esa persona
//   y su «Solución» entra como seguimiento de solución (resuelve el ticket y avisa al cliente).
// Las tareas normales (sin ticket) solo registran quién y cuándo se completaron.
const handler = async (event: DatabaseEventPayload<ObjectRecordUpdateEvent<Row>>) => {
  if (!event.name.endsWith('.updated')) return { skipped: event.name };
  const after = event.properties.after;
  const before = event.properties.before ?? {};
  const updatedFields = event.properties.updatedFields ?? [];
  if (!updatedFields.includes('status') || before.status === after.status) {
    return { skipped: 'sin cambio de estado' };
  }

  const actorId = event.workspaceMemberId ?? null;
  const ticketId = relationId(after, 'ticket');
  const patch: Record<string, unknown> = {};

  if (after.status === 'IN_PROGRESS' && actorId && !relationId(after, 'assignee')) {
    patch.assigneeId = actorId;
    const ticket = await getRecord<Row>('tickets', ticketId);
    if (ticket && isOpenStatus(ticket.status) && !relationId(ticket, 'assignee')) {
      await updateRecord('tickets', ticket.id, { assigneeId: actorId });
    }
  }

  if (after.status === 'DONE' && ticketId && !String(after.resolution ?? '').trim()) {
    // Sin solución no se puede cerrar una tarea de ticket: es lo que recibe el cliente.
    // (La regla de validación lo impide en la interfaz donde Twenty la aplica; aquí,
    // por si no, la tarea vuelve a «En curso» y el ticket no cambia.)
    const ticket = await getRecord<Row>('tickets', ticketId);
    if (ticket && isOpenStatus(ticket.status)) {
      await updateRecord('tasks', after.id, { status: 'IN_PROGRESS' });
      return { taskId: after.id, ticketId, reverted: 'falta la solución' };
    }
  }

  if (after.status === 'DONE') {
    const completerId = pickCompleter({
      actorId,
      updatedById: after.updatedBy?.workspaceMemberId,
      assigneeId: relationId(after, 'assignee'),
      technicianIds: await taskTechnicianIds(after.id),
    });
    if (!after.completedAt) patch.completedAt = new Date().toISOString();
    if (completerId) {
      patch.completedById = completerId;
      if (!relationId(after, 'assignee')) patch.assigneeId = completerId;
    }

    const ticket = await getRecord<Row>('tickets', ticketId);
    if (ticket && isOpenStatus(ticket.status)) {
      const who = await memberName(completerId);
      const solution = String(after.resolution ?? '').trim();
      if (completerId) {
        await updateRecord('tickets', ticket.id, {
          resolvedById: completerId,
          ...(relationId(ticket, 'assignee') ? {} : { assigneeId: completerId }),
        });
      }
      // El seguimiento de solución resuelve el ticket (followup-automation) y
      // eso dispara el aviso al cliente con la solución (ticket-automation).
      await createRecord('ticketFollowups', {
        name: `Solución de ${who}`.slice(0, 200),
        body: solution,
        kind: 'SOLUTION',
        source: 'AGENT',
        ticketId: ticket.id,
      });
    }
  }

  if (before.status === 'DONE' && after.status !== 'DONE') {
    // Reabierta: deja de contar como completada.
    if (after.completedAt) patch.completedAt = null;
    if (relationId(after, 'completedBy')) patch.completedById = null;
  }

  if (Object.keys(patch).length > 0) await updateRecord('tasks', after.id, patch);
  return { taskId: after.id, ticketId, patch };
};

export default defineLogicFunction({
  universalIdentifier: FN.TASK_AUTOMATION,
  name: 'task-automation',
  description:
    'Registra quién empieza y completa cada tarea y, en las tareas de ticket, pasa la solución al ticket y lo resuelve.',
  timeoutSeconds: 30,
  handler,
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.task.universalIdentifier,
    action: 'updated',
  },
});
