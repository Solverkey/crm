// Tareas de resolución de tickets: una tarea por ticket abierto, ofrecida a los
// técnicos de su categoría. La completa cualquiera de ellos y su solución pasa
// al ticket.

import { createRecord, getRecord, listRecords, relationId, updateRecord } from 'src/lib/twenty';

type Row = Record<string, any>;

const PRIORITY_LABEL: Record<string, string> = {
  P1: 'P1 crítica',
  P2: 'P2 alta',
  P3: 'P3 media',
  P4: 'P4 baja',
};

// Quién ha completado la tarea: quien hizo el cambio en Twenty; si el cambio
// llega por API (sin usuario), el asignado; y si solo hay un técnico, ese.
export const pickCompleter = (args: {
  actorId?: string | null;
  updatedById?: string | null;
  assigneeId?: string | null;
  technicianIds?: string[];
}): string | undefined => {
  const technicians = args.technicianIds ?? [];
  return (
    args.actorId ||
    args.updatedById ||
    args.assigneeId ||
    (technicians.length === 1 ? technicians[0] : undefined) ||
    undefined
  );
};

// Técnicos a los que se ofrece la tarea: los de la categoría y, si el ticket ya
// tiene técnico asignado, también él (el primero).
export const taskTechnicians = (categoryTechnicianIds: string[], ticketAssigneeId?: string) => {
  const ids = ticketAssigneeId ? [ticketAssigneeId, ...categoryTechnicianIds] : categoryTechnicianIds;
  return [...new Set(ids.filter(Boolean))];
};

export const taskTitle = (ticket: Row, reopened = false) =>
  `${reopened ? 'Reabierto · ' : ''}${ticket.reference ?? 'Ticket'} · ${ticket.name ?? ''}`.slice(0, 250);

export const taskBody = (ticket: Row, extra: { company?: string; requester?: string; asset?: string }) => {
  const lines = [
    `**Ticket:** ${ticket.reference ?? ''} (${PRIORITY_LABEL[ticket.priority] ?? ticket.priority ?? ''})`,
    extra.company ? `**Cuenta:** ${extra.company}` : '',
    extra.requester ? `**Solicitante:** ${extra.requester}` : '',
    extra.asset ? `**Activo:** ${extra.asset}` : '',
    '',
    String(ticket.description ?? '').trim(),
    '',
    '_Al terminar, escribe en «Solución» cómo lo has resuelto y marca la tarea como hecha: el ticket queda resuelto y se avisa al cliente._',
  ];
  return lines.filter((line, i) => line !== '' || (i > 0 && lines[i - 1] !== '')).join('\n');
};

const personName = (record?: Row) =>
  [record?.name?.firstName, record?.name?.lastName].filter(Boolean).join(' ').trim();

export const memberName = async (memberId?: string) =>
  personName(await getRecord<Row>('workspaceMembers', memberId)) || 'un técnico';

// Técnicos de la categoría. Si el ticket no tiene categoría (no encaja en
// ninguna), la tarea se ofrece a todos los técnicos para que nadie la pierda.
export const categoryTechnicianIds = async (categoryId?: string): Promise<string[]> => {
  const rows = await listRecords<Row>('categoryTechnicians', {
    ...(categoryId ? { filter: `categoryId[eq]:${categoryId}` } : {}),
    limit: 200,
  });
  return [...new Set(rows.map((row) => relationId(row, 'member')).filter(Boolean) as string[])];
};

export const taskTechnicianIds = async (taskId: string): Promise<string[]> => {
  const rows = await listRecords<Row>('taskTechnicians', { filter: `taskId[eq]:${taskId}`, limit: 100 });
  return [...new Set(rows.map((row) => relationId(row, 'member')).filter(Boolean) as string[])];
};

export const openTasksOf = (ticketId: string) =>
  listRecords<Row>('tasks', { filter: `and(ticketId[eq]:${ticketId},status[neq]:DONE)`, limit: 20 });

const addTechnicians = async (taskId: string, memberIds: string[]) => {
  const current = new Set(await taskTechnicianIds(taskId));
  for (const memberId of memberIds) {
    if (!current.has(memberId)) await createRecord('taskTechnicians', { taskId, memberId });
  }
};

// Vínculos estándar de la tarea («Relaciones»): el ticket, su cuenta y su
// solicitante. Así la tarea sale en la pestaña «Tareas» de los tres. Si el
// ticket cambia de cuenta o de solicitante, el vínculo se corrige en el sitio:
// el rol de la app no puede borrar vínculos de tareas (403), pero sí editarlos.
export const linkTargets = async (taskId: string, ticket: Row) => {
  const wanted: Record<string, string | null> = {
    targetTicketId: ticket.id,
    targetCompanyId: relationId(ticket, 'company') ?? null,
    targetPersonId: relationId(ticket, 'requester') ?? null,
  };
  const current = await listRecords<Row>('taskTargets', { filter: `taskId[eq]:${taskId}`, limit: 50 });
  for (const [key, id] of Object.entries(wanted)) {
    const existing = current.filter((target) => target[key]);
    if (existing.some((target) => target[key] === id)) continue;
    const [stale] = existing;
    if (stale) await updateRecord('taskTargets', stale.id, { [key]: id });
    else if (id) await createRecord('taskTargets', { taskId, [key]: id });
  }
};

// Crea la tarea del ticket si no tiene ya una abierta. Si la tiene, le añade
// los técnicos que falten (por ejemplo, al cambiar la categoría).
export const ensureResolutionTask = async (ticket: Row, options: { reopened?: boolean } = {}) => {
  const technicians = taskTechnicians(
    await categoryTechnicianIds(relationId(ticket, 'category')),
    relationId(ticket, 'assignee'),
  );

  const [open] = await openTasksOf(ticket.id);
  if (open) {
    await addTechnicians(open.id, technicians);
    // Tarea creada sin técnicos (ticket sin categoría): al ponerla, se asigna como al crearla.
    const assigneeId = relationId(ticket, 'assignee') ?? (technicians.length === 1 ? technicians[0] : undefined);
    const update: Row = {};
    if (!relationId(open, 'assignee') && assigneeId) update.assigneeId = assigneeId;
    // El SLA cambia con la categoría o la prioridad: la tarea vence con él.
    const due = ticket.slaResolutionDueAt ?? null;
    if (due && (!open.dueAt || new Date(open.dueAt).getTime() !== new Date(due).getTime())) update.dueAt = due;
    if (Object.keys(update).length > 0) await updateRecord('tasks', open.id, update);
    await linkTargets(open.id, ticket);
    return { taskId: open.id, created: false };
  }

  const [company, requester, asset] = await Promise.all([
    getRecord<Row>('companies', relationId(ticket, 'company')),
    getRecord<Row>('people', relationId(ticket, 'requester')),
    getRecord<Row>('assets', relationId(ticket, 'asset')),
  ]);

  const assigneeId = relationId(ticket, 'assignee') ?? (technicians.length === 1 ? technicians[0] : null);
  const task = await createRecord<Row>('tasks', {
    title: taskTitle(ticket, options.reopened),
    bodyV2: {
      markdown: taskBody(ticket, {
        company: company?.name,
        requester: personName(requester),
        asset: asset?.name,
      }),
    },
    status: 'TODO',
    dueAt: ticket.slaResolutionDueAt ?? null,
    ticketId: ticket.id,
    assigneeId,
  });

  await addTechnicians(task.id, technicians);
  // Vínculos estándar: la tarea aparece en la pestaña «Tareas» del ticket y de la cuenta.
  await linkTargets(task.id, ticket);

  return { taskId: task.id, created: true, technicians: technicians.length };
};

// El ticket se ha resuelto o cerrado por otra vía: se cierran sus tareas pendientes.
export const closeOpenTasks = async (ticketId: string, note: string) => {
  const tasks = await openTasksOf(ticketId);
  for (const task of tasks) {
    await updateRecord('tasks', task.id, {
      status: 'DONE',
      completedAt: new Date().toISOString(),
      ...(task.resolution ? {} : { resolution: note }),
    });
  }
  return tasks.length;
};

// El SLA de resolución ha cambiado (prioridad o categoría): las tareas pendientes vencen con él.
export const syncTaskDue = async (ticketId: string, due?: string | null) => {
  if (!due) return;
  for (const task of await openTasksOf(ticketId)) {
    if (!task.dueAt || new Date(task.dueAt).getTime() !== new Date(due).getTime()) {
      await updateRecord('tasks', task.id, { dueAt: due });
    }
  }
};

// Al asignar el ticket a mano, la tarea pendiente sin asignar pasa a esa persona.
export const assignOpenTasks = async (ticketId: string, memberId: string) => {
  for (const task of await openTasksOf(ticketId)) {
    await addTechnicians(task.id, [memberId]);
    if (!relationId(task, 'assignee')) await updateRecord('tasks', task.id, { assigneeId: memberId });
  }
};
