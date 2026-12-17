import { defineLogicFunction } from 'twenty-sdk/define';
import type {
  DatabaseEventPayload,
  ObjectRecordCreateEvent,
  ObjectRecordDeleteEvent,
  ObjectRecordUpdateEvent,
} from 'twenty-sdk/logic-function';

import { MetadataApiClient } from 'twenty-client-sdk/metadata';

import { FN, OBJ } from 'src/constants/ids';
import { syncClockButton } from 'src/lib/clock-button';
import { normalizeTimeEntry, totalHours } from 'src/lib/time-entries';
import {
  getRecord,
  listAllRecords,
  listRecords,
  relationId,
  updateRecord,
} from 'src/lib/twenty';

type Row = Record<string, any>;
type Event =
  | DatabaseEventPayload<ObjectRecordCreateEvent<Row>>
  | DatabaseEventPayload<ObjectRecordUpdateEvent<Row>>
  | DatabaseEventPayload<ObjectRecordDeleteEvent<Row>>;

// Campos que, si cambian, mueven los totales de la tarea y del ticket.
const TOTAL_FIELDS = ['minutes', 'endedAt', 'startedAt', 'isRunning', 'taskId', 'ticketId', 'task', 'ticket'];

// Empresa de la tarea: la de su ticket o, si no tiene, la empresa (o la de la
// persona) a la que está vinculada la tarea.
const companyOfTask = async (taskId: string): Promise<string | undefined> => {
  const targets = await listRecords<Row>('taskTargets', { filter: `taskId[eq]:${taskId}`, limit: 20 });
  const direct = targets.map((t) => relationId(t, 'targetCompany')).find(Boolean);
  if (direct) return direct;
  for (const personId of targets.map((t) => relationId(t, 'targetPerson')).filter(Boolean)) {
    const person = await getRecord<Row>('people', personId);
    const companyId = relationId(person, 'company');
    if (companyId) return companyId;
  }
  return undefined;
};

const setTotal = async (namePlural: 'tasks' | 'tickets', filterField: string, id?: string) => {
  if (!id) return;
  const [record, entries] = await Promise.all([
    getRecord<Row>(namePlural, id),
    listAllRecords<Row>('timeEntries', { filter: `${filterField}[eq]:${id}` }),
  ]);
  if (!record) return;
  const total = totalHours(entries);
  if (Number(record.timeSpentHours ?? 0) !== total) {
    await updateRecord(namePlural, id, { timeSpentHours: total });
  }
};

// Botón de reloj de arriba: reloj con play y punto rojo si hay algún
// cronómetro en marcha en el espacio de trabajo; reloj solo si no.
const syncClock = async (): Promise<boolean> => {
  const running = await listRecords<Row>('timeEntries', { filter: 'isRunning[eq]:true', limit: 1 });
  return syncClockButton(new MetadataApiClient(), running.length > 0);
};

const handler = async (event: Event) => {
  const action = event.name.split('.').pop();
  const props = event.properties as Row;
  // Los eventos pueden llegar desordenados: se trabaja con el registro tal y
  // como está ahora, no con la foto del evento.
  const after: Row | undefined =
    props.after?.id && (action === 'created' || action === 'updated')
      ? (await getRecord<Row>('timeEntries', props.after.id)) ?? undefined
      : props.after;
  const before: Row = props.before ?? {};

  if (action !== 'created' && action !== 'updated') {
    // Borrada o restaurada: solo cambian los totales.
    const row = after ?? before;
    await setTotal('tasks', 'taskId', relationId(row, 'task'));
    await setTotal('tickets', 'ticketId', relationId(row, 'ticket'));
    const clock = await syncClock();
    return { action, totals: true, clock };
  }
  if (!after?.id) return { skipped: 'sin registro' };

  const changed: string[] =
    action === 'created'
      ? Object.keys(after).filter((k) => after[k] !== null && after[k] !== undefined && after[k] !== '')
      : props.updatedFields ?? [];

  const patch = normalizeTimeEntry(after, changed);

  // Ticket, empresa y técnico se rellenan a partir de la tarea y de quien la imputa.
  const taskId = relationId(after, 'task');
  let ticketId = relationId(after, 'ticket');
  const taskChanged = action === 'created' || changed.includes('taskId') || changed.includes('task');
  if (taskId && taskChanged) {
    const task = await getRecord<Row>('tasks', taskId);
    const taskTicketId = relationId(task, 'ticket');
    if (taskTicketId && taskTicketId !== ticketId) {
      ticketId = taskTicketId;
      patch.ticketId = ticketId;
    }
    if (!String(after.name ?? '').trim() && task?.title) patch.name = String(task.title).slice(0, 200);
  }
  if (!relationId(after, 'company')) {
    const ticket = ticketId ? await getRecord<Row>('tickets', ticketId) : undefined;
    const companyId = relationId(ticket, 'company') ?? (taskId ? await companyOfTask(taskId) : undefined);
    if (companyId) patch.companyId = companyId;
  }
  if (!relationId(after, 'technician') && event.workspaceMemberId) {
    patch.technicianId = event.workspaceMemberId;
  }
  if (!String(after.name ?? '').trim() && !patch.name) patch.name = 'Trabajo';

  if (Object.keys(patch).length > 0) await updateRecord('timeEntries', after.id, patch);

  // Un técnico solo tiene un cronómetro en marcha: al arrancar uno se paran los
  // anteriores (solo los empezados antes, por si los eventos llegan desordenados).
  const technicianId = patch.technicianId ?? relationId(after, 'technician');
  const startedNow = action === 'created' && !after.endedAt && after.source === 'TIMER';
  let stopped = 0;
  if (startedNow && technicianId) {
    const running = await listRecords<Row>('timeEntries', {
      filter: `and(technicianId[eq]:${technicianId},isRunning[eq]:true,id[neq]:${after.id},startedAt[lte]:"${after.startedAt}")`,
      limit: 20,
    });
    for (const other of running) {
      await updateRecord('timeEntries', other.id, { endedAt: new Date().toISOString() });
      stopped++;
    }
  }

  const touched = action === 'created' || changed.some((f) => TOTAL_FIELDS.includes(f)) || Object.keys(patch).length > 0;
  if (touched) {
    await setTotal('tasks', 'taskId', taskId);
    await setTotal('tickets', 'ticketId', ticketId);
    const oldTaskId = relationId(before, 'task');
    const oldTicketId = relationId(before, 'ticket');
    if (oldTaskId && oldTaskId !== taskId) await setTotal('tasks', 'taskId', oldTaskId);
    if (oldTicketId && oldTicketId !== ticketId) await setTotal('tickets', 'ticketId', oldTicketId);
  }

  const clock = await syncClock();

  return { id: after.id, action, patch, stopped, clock };
};

export default defineLogicFunction({
  universalIdentifier: FN.TIME_ENTRY_AUTOMATION,
  name: 'time-entry-automation',
  description:
    'Cuadra inicio, fin, minutos y horas de cada imputación, rellena ticket, empresa y técnico, para el cronómetro anterior del técnico y suma las horas de la tarea y del ticket.',
  timeoutSeconds: 30,
  handler,
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: OBJ.TIME_ENTRY,
    action: '*',
  },
});
