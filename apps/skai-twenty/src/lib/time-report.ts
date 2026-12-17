// Agrupación de imputaciones de horas para el informe (página y herramienta del MCP).

import { entryMinutes } from 'src/lib/time-format';

type Named = { id?: string; name?: string | { firstName?: string; lastName?: string } | null } | null | undefined;

export type ReportEntry = {
  id: string;
  name?: string | null;
  startedAt?: string | null;
  endedAt?: string | null;
  minutes?: number | null;
  source?: string | null;
  technicianId?: string | null;
  companyId?: string | null;
  ticketId?: string | null;
  taskId?: string | null;
  technician?: Named;
  company?: Named;
  ticket?: { id?: string; reference?: string | null; name?: string | null } | null;
  task?: { id?: string; title?: string | null } | null;
};

export type GroupBy = 'technician' | 'company' | 'ticket' | 'task';

export const GROUP_BY_VALUES: GroupBy[] = ['technician', 'company', 'ticket', 'task'];

export const nameOf = (n: Named): string => {
  if (!n?.name) return '';
  if (typeof n.name === 'string') return n.name;
  return [n.name.firstName, n.name.lastName].filter(Boolean).join(' ').trim();
};

export const technicianLabel = (e: ReportEntry) => nameOf(e.technician) || '(Sin técnico)';
export const companyLabel = (e: ReportEntry) => nameOf(e.company) || '(Sin empresa)';
export const ticketLabel = (e: ReportEntry) =>
  e.ticket?.id ? [e.ticket.reference, e.ticket.name].filter(Boolean).join(' · ') || 'Ticket' : '(Sin ticket)';
export const taskLabel = (e: ReportEntry) =>
  e.task?.title || (e.task?.id ? 'Tarea sin título' : '(Sin tarea)');

export const groupKey = (e: ReportEntry, by: GroupBy): [string, string] => {
  switch (by) {
    case 'technician':
      return [e.technician?.id ?? e.technicianId ?? '-', technicianLabel(e)];
    case 'company':
      return [e.company?.id ?? e.companyId ?? '-', companyLabel(e)];
    case 'ticket':
      return [e.ticket?.id ?? e.ticketId ?? '-', ticketLabel(e)];
    case 'task':
      return [e.task?.id ?? e.taskId ?? '-', taskLabel(e)];
  }
};

export type ReportGroup = { key: string; label: string; minutes: number; entries: ReportEntry[] };

// Grupos ordenados de más a menos tiempo. Las que siguen en marcha cuentan hasta `now`.
export const groupEntries = (entries: ReportEntry[], by: GroupBy, now = Date.now()): ReportGroup[] => {
  const map = new Map<string, ReportGroup>();
  for (const e of entries) {
    const [key, label] = groupKey(e, by);
    const g = map.get(key) ?? { key, label, minutes: 0, entries: [] };
    g.minutes += entryMinutes(e, now);
    g.entries.push(e);
    map.set(key, g);
  }
  return [...map.values()].sort((a, b) => b.minutes - a.minutes);
};
