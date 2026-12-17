import { defineLogicFunction } from 'twenty-sdk/define';
import type { InputJsonSchema } from 'twenty-sdk/logic-function';

import { FN } from 'src/constants/ids';
import { entryMinutes, presetRange, todayIn, zonedRangeBounds } from 'src/lib/time-format';
import { minutesToHours } from 'src/lib/time-entries';
import {
  companyLabel,
  GROUP_BY_VALUES,
  type GroupBy,
  groupEntries,
  type ReportEntry,
  taskLabel,
  technicianLabel,
  ticketLabel,
} from 'src/lib/time-report';
import { findCompanies, findMembers, findTicket, memberFullName } from 'src/lib/time-tools';
import { errorMessage, listAllRecords } from 'src/lib/twenty';

type Args = {
  from?: string;
  to?: string;
  groupBy?: GroupBy;
  technician?: string;
  company?: string;
  ticket?: string;
  includeEntries?: boolean;
};

const TZ = 'Europe/Madrid';
const DATE = /^\d{4}-\d{2}-\d{2}$/;

const madridDateTime = (iso?: string | null) =>
  iso
    ? new Intl.DateTimeFormat('es-ES', {
        timeZone: TZ,
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso))
    : null;

const inList = (ids: string[]) => `[${ids.map((id) => `"${id}"`).join(',')}]`;

const handler = async (args: Args = {}) => {
  try {
    const [monthFrom, monthTo] = presetRange('month', new Date(`${todayIn(TZ)}T12:00:00Z`));
    const from = args.from?.trim() || monthFrom;
    const to = args.to?.trim() || monthTo;
    if (!DATE.test(from) || !DATE.test(to)) return { error: 'from y to van en formato AAAA-MM-DD.' };
    if (from > to) return { error: 'from no puede ser posterior a to.' };
    const groupBy: GroupBy = GROUP_BY_VALUES.includes(args.groupBy as GroupBy) ? (args.groupBy as GroupBy) : 'technician';
    const bounds = zonedRangeBounds(from, to, TZ)!;

    const parts = [`startedAt[gte]:"${bounds[0]}"`, `startedAt[lt]:"${bounds[1]}"`];
    const applied: Record<string, string[]> = {};
    if (args.technician?.trim()) {
      const members = await findMembers(args.technician);
      if (members.length === 0) return { error: `No hay ningún técnico que coincida con «${args.technician}».` };
      parts.push(`technicianId[in]:${inList(members.map((m) => m.id))}`);
      applied.technician = members.map(memberFullName);
    }
    if (args.company?.trim()) {
      const companies = await findCompanies(args.company);
      if (companies.length === 0) return { error: `No hay ninguna empresa que coincida con «${args.company}».` };
      parts.push(`companyId[in]:${inList(companies.map((c) => c.id))}`);
      applied.company = companies.map((c) => String(c.name ?? c.id));
    }
    if (args.ticket?.trim()) {
      const ticket = await findTicket(args.ticket);
      if (!ticket) return { error: `No encuentro el ticket «${args.ticket}».` };
      parts.push(`ticketId[eq]:${ticket.id}`);
      applied.ticket = [[ticket.reference, ticket.name].filter(Boolean).join(' · ')];
    }

    const entries = await listAllRecords<ReportEntry>('timeEntries', {
      filter: `and(${parts.join(',')})`,
      depth: 1,
      order_by: 'startedAt[AscNullsLast]',
    });
    const now = Date.now();
    const groups = groupEntries(entries, groupBy, now);
    const totalMinutes = groups.reduce((s, g) => s + g.minutes, 0);

    return {
      range: { from, to, timeZone: TZ },
      groupBy,
      filters: applied,
      totalHours: minutesToHours(totalMinutes),
      totalMinutes: Math.round(totalMinutes),
      entryCount: entries.length,
      runningCount: entries.filter((e) => !e.endedAt).length,
      note: 'Las imputaciones en marcha cuentan hasta ahora. Horas con 2 decimales.',
      groups: groups.map((g) => ({
        id: g.key === '-' ? null : g.key,
        label: g.label,
        hours: minutesToHours(g.minutes),
        minutes: Math.round(g.minutes),
        entryCount: g.entries.length,
        percent: totalMinutes > 0 ? Math.round((g.minutes / totalMinutes) * 1000) / 10 : 0,
      })),
      ...(args.includeEntries
        ? {
            entries: entries.slice(0, 300).map((e) => ({
              id: e.id,
              start: madridDateTime(e.startedAt),
              minutes: Math.round(entryMinutes(e, now)),
              running: !e.endedAt,
              source: e.source,
              technician: technicianLabel(e),
              company: companyLabel(e),
              ticket: ticketLabel(e),
              task: taskLabel(e),
              concept: e.name ?? null,
            })),
            entriesTruncated: entries.length > 300,
          }
        : {}),
    };
  } catch (error) {
    return { error: errorMessage(error) };
  }
};

const inputSchema: InputJsonSchema = {
  type: 'object',
  properties: {
    from: { type: 'string', description: 'Primer día incluido, AAAA-MM-DD (hora de Madrid). Por defecto, el día 1 del mes actual.' },
    to: { type: 'string', description: 'Último día incluido, AAAA-MM-DD. Por defecto, el último día del mes actual.' },
    groupBy: {
      type: 'string',
      enum: ['technician', 'company', 'ticket', 'task'],
      description: 'Cómo agrupar el tiempo: por técnico (por defecto), empresa, ticket o tarea.',
    },
    technician: { type: 'string', description: 'Filtra por técnico: nombre (o parte), email o id del miembro.' },
    company: { type: 'string', description: 'Filtra por empresa: nombre (o parte) o id.' },
    ticket: { type: 'string', description: 'Filtra por ticket: referencia (TCK-000004 o 4) o id.' },
    includeEntries: { type: 'boolean', description: 'true para devolver también cada imputación (máx. 300).' },
  },
};

export default defineLogicFunction({
  universalIdentifier: FN.TOOL_TIME_REPORT,
  name: 'time_report',
  description:
    'Informe del tiempo dedicado a soporte (imputaciones de horas de las tareas) entre dos fechas, agrupado por técnico, empresa, ticket o tarea, con filtros opcionales por técnico, empresa o ticket. Devuelve horas totales y por grupo.',
  timeoutSeconds: 60,
  handler,
  toolTriggerSettings: { inputSchema },
});
