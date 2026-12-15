import { defineLogicFunction } from 'twenty-sdk/define';
import type {
  DatabaseEventPayload,
  ObjectRecordCreateEvent,
  ObjectRecordUpdateEvent,
} from 'twenty-sdk/logic-function';

import { FN, OBJ } from 'src/constants/ids';
import { queueTicketNotification } from 'src/lib/notify';
import {
  assignOpenTasks,
  closeOpenTasks,
  ensureResolutionTask,
  syncTaskDue,
  linkTargets,
  openTasksOf,
} from 'src/lib/support-tasks';
import {
  addHours,
  computePriority,
  DEFAULT_SLA_HOURS,
  formatReference,
  isOpenStatus,
  type Priority,
} from 'src/lib/tickets';
import { getRecord, listRecords, relationId, updateRecord } from 'src/lib/twenty';

type Ticket = Record<string, any>;
type Event =
  | DatabaseEventPayload<ObjectRecordCreateEvent<Ticket>>
  | DatabaseEventPayload<ObjectRecordUpdateEvent<Ticket>>;

const nextNumber = async (): Promise<number> => {
  const [last] = await listRecords<Ticket>('tickets', {
    order_by: 'number[DescNullsLast]',
    filter: 'number[is]:NOT_NULL',
    limit: 1,
  });
  return (Number(last?.number) || 0) + 1;
};

const slaDates = async (ticket: Ticket, priority: Priority, from: Date) => {
  const category = await getRecord<Ticket>('ticketCategories', relationId(ticket, 'category'));
  const defaults = DEFAULT_SLA_HOURS[priority];
  const response = Number(category?.responseHours) || defaults.response;
  const resolution = Number(category?.resolutionHours) || defaults.resolution;
  return {
    slaResponseDueAt: addHours(from, response).toISOString(),
    slaResolutionDueAt: addHours(from, resolution).toISOString(),
  };
};

// Hereda la cuenta del solicitante o, si no, del activo.
const inheritedCompany = async (ticket: Ticket) => {
  const person = await getRecord<Ticket>('people', relationId(ticket, 'requester'));
  const fromPerson = relationId(person, 'company');
  if (fromPerson) return fromPerson;
  const asset = await getRecord<Ticket>('assets', relationId(ticket, 'asset'));
  return relationId(asset, 'company');
};

const sameValue = (a: unknown, b: unknown) => {
  if ((a === null || a === undefined || a === '') && (b === null || b === undefined || b === '')) {
    return true;
  }
  const isDate = (v: unknown) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(v);
  if (isDate(a) && isDate(b)) {
    return new Date(a as string).getTime() === new Date(b as string).getTime();
  }
  return a === b;
};

const handler = async (event: Event) => {
  const isCreate = event.name.endsWith('.created');
  if (!isCreate && !event.name.endsWith('.updated')) return { skipped: event.name };

  const after = event.properties.after as Ticket;
  const before = (isCreate ? {} : (event.properties as any).before ?? {}) as Ticket;
  const updatedFields: string[] = isCreate ? [] : ((event.properties as any).updatedFields ?? []);
  const changed = (field: string) =>
    isCreate || updatedFields.includes(field) || updatedFields.includes(`${field}Id`);

  const patch: Record<string, unknown> = {};
  const now = new Date();

  // Número y referencia.
  if (!after.number) {
    const number = await nextNumber();
    patch.number = number;
    patch.reference = formatReference(number);
  } else if (!after.reference) {
    patch.reference = formatReference(Number(after.number));
  }

  // Prioridad por matriz urgencia × impacto (al crear o si cambian).
  let priority = (after.priority as Priority) || 'P3';
  if (isCreate || changed('urgency') || changed('impact')) {
    const computed = computePriority(after.urgency, after.impact);
    if (computed !== after.priority) {
      patch.priority = computed;
    }
    priority = computed;
  }

  // Cuenta heredada.
  if (!relationId(after, 'company') && (changed('requester') || changed('asset'))) {
    const companyId = await inheritedCompany(after);
    if (companyId) patch.companyId = companyId;
  }

  // SLA: al crear, o si cambia la categoría/prioridad mientras sigue abierto
  // y aún no hay primera respuesta.
  const slaChanged = changed('category') || 'priority' in patch || changed('priority');
  if (
    !after.slaResolutionDueAt ||
    (!isCreate && slaChanged && isOpenStatus(after.status) && !after.firstResponseAt)
  ) {
    const from = after.createdAt ? new Date(after.createdAt) : now;
    const dates = await slaDates(after, priority, from);
    if (
      !sameValue(dates.slaResponseDueAt, after.slaResponseDueAt) ||
      !sameValue(dates.slaResolutionDueAt, after.slaResolutionDueAt)
    ) {
      Object.assign(patch, dates);
      patch.slaStatus = 'ON_TIME';
    }
  }

  // Estado y fechas.
  const status = after.status as string;
  if (status === 'NEW' && relationId(after, 'assignee') && changed('assignee')) {
    patch.status = 'ASSIGNED';
  }
  if (changed('status') && before.status !== status) {
    if (status === 'RESOLVED' && !after.resolvedAt) {
      patch.resolvedAt = now.toISOString();
    }
    if (status === 'CLOSED') {
      if (!after.closedAt) patch.closedAt = now.toISOString();
      if (!after.resolvedAt) patch.resolvedAt = now.toISOString();
    }
    if (status === 'RESOLVED' || status === 'CLOSED') {
      const due = after.slaResolutionDueAt ? new Date(after.slaResolutionDueAt) : undefined;
      const resolvedAt = new Date((patch.resolvedAt as string) ?? after.resolvedAt ?? now);
      patch.slaStatus = due && resolvedAt > due ? 'BREACHED' : 'MET';
    }
    if (isOpenStatus(status) && (after.resolvedAt || after.closedAt)) {
      // Reabierto.
      patch.resolvedAt = null;
      patch.closedAt = null;
    }
  }

  // Solo se escribe lo que cambia: la propia escritura vuelve a disparar esta
  // función, y así la segunda pasada no hace nada.
  for (const [key, value] of Object.entries(patch)) {
    const current = key.endsWith('Id') ? relationId(after, key.slice(0, -2)) : after[key];
    if (sameValue(value, current)) delete patch[key];
  }

  const ticket = { ...after, ...patch };
  if (Object.keys(patch).length > 0) {
    await updateRecord('tickets', after.id, patch);
  }

  // Avisos al solicitante por SKAI (solo si están activados en la app).
  const reference = ticket.reference ?? '';
  if (isCreate) {
    await queueTicketNotification({
      ticket,
      purpose: 'TICKET_CREATED',
      subject: `${reference} abierto`,
      body: `Hemos registrado tu solicitud ${reference}: «${ticket.name ?? ''}». Te avisaremos de cualquier novedad. Si necesitas añadir algo, responde indicando la referencia.`,
    });
  } else if (changed('status') && before.status !== 'RESOLVED' && status === 'RESOLVED') {
    await queueTicketNotification({
      ticket,
      purpose: 'TICKET_RESOLVED',
      subject: `${reference} resuelto`,
      body: `Tu solicitud ${reference} («${ticket.name ?? ''}») está resuelta.${
        ticket.resolution ? ` Solución: ${String(ticket.resolution).slice(0, 600)}` : ''
      } Si sigue sin funcionar, responde y lo reabrimos.`,
    });
  }

  // Tareas para los técnicos de la categoría.
  const wasOpen = isCreate || isOpenStatus(before.status);
  const statusChanged = changed('status') && before.status !== status;
  let tasks: unknown;
  if (isCreate && isOpenStatus(status)) {
    tasks = await ensureResolutionTask(ticket);
  } else if (statusChanged && wasOpen && !isOpenStatus(status)) {
    tasks = { closed: await closeOpenTasks(after.id, `Resuelto desde el ticket (${status === 'CLOSED' ? 'cerrado' : 'resuelto'}).`) };
  } else if (statusChanged && !wasOpen && isOpenStatus(status)) {
    tasks = await ensureResolutionTask(ticket, { reopened: true });
  } else if (isOpenStatus(status) && changed('category') && relationId(ticket, 'category')) {
    tasks = await ensureResolutionTask(ticket);
  } else if (isOpenStatus(status) && changed('assignee') && relationId(ticket, 'assignee')) {
    await assignOpenTasks(after.id, relationId(ticket, 'assignee') as string);
  }
  if (!isCreate && isOpenStatus(status) && 'slaResolutionDueAt' in patch) {
    await syncTaskDue(after.id, patch.slaResolutionDueAt as string | null);
  }
  if (!isCreate && isOpenStatus(status) && (changed('company') || changed('requester') || 'companyId' in patch)) {
    for (const task of await openTasksOf(after.id)) await linkTargets(task.id, ticket);
  }

  return { ticketId: after.id, patch, tasks };
};

export default defineLogicFunction({
  universalIdentifier: FN.TICKET_AUTOMATION,
  name: 'ticket-automation',
  description:
    'Numera los tickets, calcula prioridad y SLA, hereda la cuenta, gestiona fechas de resolución/cierre, crea la tarea para los técnicos de la categoría y encola los avisos SKAI.',
  timeoutSeconds: 30,
  handler,
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: OBJ.TICKET,
    action: '*',
  },
});
