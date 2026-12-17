// Utilidades de las herramientas de horas (IA y MCP de Twenty).

import { filterText, getRecord, listRecords, relationId } from 'src/lib/twenty';

type Row = Record<string, any>;

const fold = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isUuid = (v: unknown): boolean => typeof v === "string" && UUID.test(v.trim());

export const memberFullName = (m?: Row) =>
  [m?.name?.firstName, m?.name?.lastName].filter(Boolean).join(' ').trim();

// Miembros cuyo id coincide o cuyo nombre contiene el texto (sin tildes ni mayúsculas).
export const findMembers = async (query: string): Promise<Row[]> => {
  const members = await listRecords<Row>('workspaceMembers', { limit: 200 });
  if (isUuid(query)) return members.filter((m) => m.id === query.trim());
  const q = fold(query);
  return members.filter((m) => fold(memberFullName(m)).includes(q) || fold(String(m.userEmail ?? '')).includes(q));
};

export const findCompanies = async (query: string): Promise<Row[]> => {
  if (isUuid(query)) {
    const c = await getRecord<Row>('companies', query.trim());
    return c ? [c] : [];
  }
  return listRecords<Row>('companies', { filter: `name[ilike]:"%${filterText(query)}%"`, limit: 25 });
};

// Ticket por id o por referencia (TCK-000004, 000004 o 4).
export const findTicket = async (query: string): Promise<Row | undefined> => {
  if (isUuid(query)) return getRecord<Row>('tickets', query.trim());
  const digits = query.replace(/\D/g, '');
  if (!digits) return undefined;
  const [ticket] = await listRecords<Row>('tickets', { filter: `number[eq]:${Number(digits)}`, limit: 1 });
  return ticket;
};

// Tarea a la que imputar: la indicada o, si solo se da el ticket, su tarea de
// resolución abierta más reciente (o la más reciente si están todas hechas).
export const resolveTask = async (args: {
  taskId?: string;
  ticket?: string;
}): Promise<{ task?: Row; error?: string }> => {
  if (args.taskId) {
    if (!isUuid(args.taskId)) return { error: 'taskId no es un id válido; búscalo con search_records.' };
    const task = await getRecord<Row>('tasks', args.taskId.trim());
    return task ? { task } : { error: `No existe la tarea ${args.taskId}.` };
  }
  if (args.ticket) {
    const ticket = await findTicket(args.ticket);
    if (!ticket) return { error: `No encuentro el ticket ${args.ticket}.` };
    const tasks = await listRecords<Row>('tasks', {
      filter: `ticketId[eq]:${ticket.id}`,
      order_by: 'createdAt[DescNullsLast]',
      limit: 20,
    });
    const task = tasks.find((t) => t.status !== 'DONE') ?? tasks[0];
    return task
      ? { task }
      : { error: `El ticket ${ticket.reference ?? args.ticket} no tiene tareas: indica taskId.` };
  }
  return { error: 'Indica taskId o ticket (referencia TCK-…).' };
};

// Técnico: el indicado (id o nombre) o quien llama.
export const resolveTechnician = async (
  technician: string | undefined,
  callerMemberId: string | null,
): Promise<{ id?: string; error?: string }> => {
  if (technician) {
    const found = await findMembers(technician);
    if (found.length === 1) return { id: found[0].id };
    if (found.length === 0) return { error: `No hay ningún miembro que coincida con «${technician}».` };
    return {
      error: `«${technician}» coincide con varios miembros: ${found.map(memberFullName).join(', ')}. Sé más concreto.`,
    };
  }
  if (callerMemberId) return { id: callerMemberId };
  return { error: 'No sé quién eres (llamada sin usuario): indica technician con el nombre del técnico.' };
};

export const taskSummary = (task?: Row) =>
  task ? { id: task.id, title: task.title, ticketId: relationId(task, 'ticket') ?? null } : null;
