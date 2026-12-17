import { Fragment, useCallback, useEffect, useMemo, useState } from 'react';

import { RestApiClient } from 'twenty-client-sdk/rest';
import { copyToClipboard, enqueueSnackbar } from 'twenty-sdk/front-component';
import { defineFrontComponent } from 'twenty-sdk/define';
import { SegmentedControl } from 'twenty-ui/components/input';
import { IconCopy } from 'twenty-ui/icon';
import { Banner, Loader } from 'twenty-ui/primitives/feedback';
import { Button, Field, Input } from 'twenty-ui/primitives/input';
import { Heading, Text } from 'twenty-ui/primitives/typography';
import { useTheme } from 'twenty-ui/theme';

import { FRONT } from 'src/constants/ids';
import {
  entryMinutes,
  formatDateTime,
  formatHours,
  formatMinutes,
  presetRange,
  type RangePreset,
  rangeBounds,
} from 'src/lib/time-format';

// Informe de horas: tiempo imputado entre dos fechas, agrupado por técnico,
// empresa, ticket o tarea. Cada grupo se despliega con sus registros y todo
// se puede copiar como CSV para pegarlo en una hoja de cálculo.

type Named = { id?: string; name?: string | { firstName?: string; lastName?: string } | null };
type Entry = {
  id: string;
  name?: string;
  startedAt?: string | null;
  endedAt?: string | null;
  minutes?: number | null;
  source?: string;
  technician?: Named | null;
  company?: Named | null;
  ticket?: { id?: string; reference?: string | null; name?: string | null } | null;
  task?: { id?: string; title?: string | null } | null;
};

type GroupBy = 'technician' | 'company' | 'ticket' | 'task';

const GROUPS: { value: GroupBy; label: string }[] = [
  { value: 'technician', label: 'Técnico' },
  { value: 'company', label: 'Empresa' },
  { value: 'ticket', label: 'Ticket' },
  { value: 'task', label: 'Tarea' },
];

const PRESETS: { value: RangePreset; label: string }[] = [
  { value: 'today', label: 'Hoy' },
  { value: 'week', label: 'Esta semana' },
  { value: 'month', label: 'Este mes' },
  { value: 'lastMonth', label: 'Mes pasado' },
  { value: 'year', label: 'Este año' },
];

const nameOf = (n?: Named | null): string => {
  if (!n?.name) return '';
  if (typeof n.name === 'string') return n.name;
  return [n.name.firstName, n.name.lastName].filter(Boolean).join(' ').trim();
};

const technicianLabel = (e: Entry) => nameOf(e.technician) || '(Sin técnico)';
const companyLabel = (e: Entry) => nameOf(e.company) || '(Sin empresa)';
const ticketLabel = (e: Entry) =>
  e.ticket?.id ? [e.ticket.reference, e.ticket.name].filter(Boolean).join(' · ') || 'Ticket' : '(Sin ticket)';
const taskLabel = (e: Entry) => e.task?.title || (e.task?.id ? 'Tarea sin título' : '(Sin tarea)');

const keyOf = (e: Entry, by: GroupBy): [string, string] => {
  switch (by) {
    case 'technician':
      return [e.technician?.id ?? '-', technicianLabel(e)];
    case 'company':
      return [e.company?.id ?? '-', companyLabel(e)];
    case 'ticket':
      return [e.ticket?.id ?? '-', ticketLabel(e)];
    case 'task':
      return [e.task?.id ?? '-', taskLabel(e)];
  }
};

const csvCell = (value: string | number) => {
  const s = String(value);
  return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

const errorText = (e: unknown) => (e instanceof Error ? e.message : String(e));

const TimeReport = () => {
  const theme = useTheme();
  const api = useMemo(() => new RestApiClient(), []);

  const [initialFrom, initialTo] = presetRange('month');
  const [from, setFrom] = useState(initialFrom);
  const [to, setTo] = useState(initialTo);
  const [groupBy, setGroupBy] = useState<GroupBy>('technician');
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>();
  const [truncated, setTruncated] = useState(false);
  const [open, setOpen] = useState<string>();

  const load = useCallback(async () => {
    const bounds = rangeBounds(from, to);
    if (!bounds) {
      setError('Revisa las fechas (AAAA-MM-DD).');
      return;
    }
    setLoading(true);
    setError(undefined);
    setOpen(undefined);
    try {
      const all: Entry[] = [];
      let cursor: string | undefined;
      let more = false;
      for (let page = 0; page < 25; page++) {
        const res = await api.get<{
          data?: { timeEntries?: Entry[] };
          pageInfo?: { hasNextPage?: boolean; endCursor?: string };
        }>('/rest/timeEntries', {
          query: {
            depth: 1,
            limit: 200,
            filter: `and(startedAt[gte]:"${bounds[0]}",startedAt[lt]:"${bounds[1]}")`,
            order_by: 'startedAt[AscNullsLast]',
            ...(cursor ? { starting_after: cursor } : {}),
          },
        });
        all.push(...(res?.data?.timeEntries ?? []));
        cursor = res?.pageInfo?.endCursor;
        more = Boolean(res?.pageInfo?.hasNextPage && cursor);
        if (!more) break;
      }
      setEntries(all);
      setTruncated(more);
    } catch (e) {
      setError(errorText(e));
    } finally {
      setLoading(false);
    }
  }, [api, from, to]);

  useEffect(() => {
    void load();
  }, [load]);

  const now = Date.now();
  const groups = useMemo(() => {
    const map = new Map<string, { key: string; label: string; minutes: number; entries: Entry[] }>();
    for (const e of entries) {
      const [key, label] = keyOf(e, groupBy);
      const g = map.get(key) ?? { key, label, minutes: 0, entries: [] };
      g.minutes += entryMinutes(e, now);
      g.entries.push(e);
      map.set(key, g);
    }
    return [...map.values()].sort((a, b) => b.minutes - a.minutes);
    // `now` cambia en cada render: el informe se recalcula al recargar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entries, groupBy]);

  const totalMinutes = groups.reduce((s, g) => s + g.minutes, 0);
  const runningCount = entries.filter((e) => !e.endedAt).length;
  const groupLabel = GROUPS.find((g) => g.value === groupBy)?.label ?? '';

  const copyCsv = async () => {
    const header = ['Fecha', 'Técnico', 'Empresa', 'Ticket', 'Tarea', 'Concepto', 'Origen', 'Minutos', 'Horas'];
    const rows = entries.map((e) => {
      const minutes = Math.round(entryMinutes(e, now));
      return [
        formatDateTime(e.startedAt),
        technicianLabel(e),
        companyLabel(e),
        ticketLabel(e),
        taskLabel(e),
        e.name ?? '',
        !e.endedAt ? 'En marcha' : e.source === 'TIMER' ? 'Cronómetro' : 'Manual',
        minutes,
        formatHours(minutes / 60),
      ];
    });
    const csv = [header, ...rows].map((r) => r.map(csvCell).join(';')).join('\n');
    await copyToClipboard(csv);
    enqueueSnackbar({ message: `Copiadas ${rows.length} filas (CSV con «;»)`, variant: 'success' });
  };

  const cell = { fontVariantNumeric: 'tabular-nums' as const, textAlign: 'right' as const, whiteSpace: 'nowrap' as const };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing['4'],
        padding: theme.spacing['4'],
        minWidth: 0,
        height: '100%',
        overflow: 'auto',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ display: 'flex', gap: theme.spacing['3'], flexWrap: 'wrap', alignItems: 'flex-end' }}>
        <Field.Root style={{ width: 160 }}>
          <Field.Label>Desde</Field.Label>
          <Input type="date" value={from} onValueChange={(v) => setFrom(v)} />
        </Field.Root>
        <Field.Root style={{ width: 160 }}>
          <Field.Label>Hasta</Field.Label>
          <Input type="date" value={to} onValueChange={(v) => setTo(v)} />
        </Field.Root>
        <div style={{ display: 'flex', gap: theme.spacing['1'], flexWrap: 'wrap' }}>
          {PRESETS.map((p) => (
            <Button
              key={p.value}
              size="sm"
              variant="ghost"
              onClick={() => {
                const [f, t] = presetRange(p.value);
                setFrom(f);
                setTo(t);
              }}
            >
              {p.label}
            </Button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: theme.spacing['3'], flexWrap: 'wrap', alignItems: 'center' }}>
        <Text size="sm" color="secondary">
          Agrupar por
        </Text>
        <SegmentedControl
          aria-label="Agrupar por"
          options={GROUPS}
          value={groupBy}
          onValueChange={(v) => {
            setGroupBy(v as GroupBy);
            setOpen(undefined);
          }}
        />
        <Button
          variant="outline"
          size="sm"
          startIcon={<IconCopy size={16} />}
          disabled={entries.length === 0}
          onClick={copyCsv}
        >
          Copiar CSV
        </Button>
      </div>

      {error && <Banner status="error">No se ha podido cargar el informe: {error}</Banner>}
      {truncated && (
        <Banner status="warning">Hay más de 5.000 registros en el rango: acorta las fechas para verlos todos.</Banner>
      )}

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: theme.spacing['6'] }}>
          <Loader />
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: theme.spacing['3'], flexWrap: 'wrap' }}>
            <Heading size="md">{formatHours(totalMinutes / 60)} h</Heading>
            <Text size="sm" color="secondary">
              {formatMinutes(totalMinutes)} · {entries.length} registros
              {runningCount > 0 ? ` · ${runningCount} en marcha (cuentan hasta ahora)` : ''}
            </Text>
          </div>

          {groups.length === 0 ? (
            <Text size="sm" color="secondary">
              No hay horas imputadas entre estas fechas.
            </Text>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${theme.border.color.medium}` }}>
                  {[groupLabel, 'Horas', 'Tiempo', 'Registros', '%'].map((h, i) => (
                    <th
                      key={h}
                      style={{
                        textAlign: i === 0 ? 'left' : 'right',
                        padding: theme.spacing['2'],
                        fontWeight: 500,
                        color: theme.font.color.secondary,
                        fontSize: theme.font.size.sm,
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {groups.map((g) => {
                  const pct = totalMinutes > 0 ? (g.minutes / totalMinutes) * 100 : 0;
                  const isOpen = open === g.key;
                  return (
                    <Fragment key={g.key}>
                      <tr
                        onClick={() => setOpen(isOpen ? undefined : g.key)}
                        style={{ cursor: 'pointer', borderBottom: `1px solid ${theme.border.color.light}` }}
                      >
                        <td style={{ padding: theme.spacing['2'] }}>
                          <Text size="sm" weight="medium">
                            {isOpen ? '▾ ' : '▸ '}
                            {g.label}
                          </Text>
                        </td>
                        <td style={{ ...cell, padding: theme.spacing['2'] }}>
                          <Text size="sm" weight="medium">
                            {formatHours(g.minutes / 60)}
                          </Text>
                        </td>
                        <td style={{ ...cell, padding: theme.spacing['2'] }}>
                          <Text size="sm">{formatMinutes(g.minutes)}</Text>
                        </td>
                        <td style={{ ...cell, padding: theme.spacing['2'] }}>
                          <Text size="sm">{g.entries.length}</Text>
                        </td>
                        <td style={{ ...cell, padding: theme.spacing['2'], width: 120 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing['2'], justifyContent: 'flex-end' }}>
                            <div
                              style={{
                                width: 60,
                                height: 6,
                                borderRadius: 3,
                                background: theme.background.tertiary,
                                overflow: 'hidden',
                              }}
                            >
                              <div style={{ width: `${pct}%`, height: '100%', background: theme.color.blue }} />
                            </div>
                            <Text size="xs" color="secondary">
                              {Math.round(pct)}%
                            </Text>
                          </div>
                        </td>
                      </tr>
                      {isOpen &&
                        g.entries.map((e) => (
                          <tr key={`${g.key}-${e.id}`} style={{ borderBottom: `1px solid ${theme.border.color.light}` }}>
                            <td colSpan={5} style={{ padding: `${theme.spacing['1']} ${theme.spacing['2']} ${theme.spacing['1']} ${theme.spacing['6']}` }}>
                              <Text size="xs" color="secondary">
                                {formatDateTime(e.startedAt)} · {formatMinutes(entryMinutes(e, now))}
                                {!e.endedAt ? ' (en marcha)' : ''} · {technicianLabel(e)} · {companyLabel(e)} ·{' '}
                                {ticketLabel(e)} · {taskLabel(e)}
                                {e.name && e.name !== e.task?.title ? ` — ${e.name}` : ''}
                              </Text>
                            </td>
                          </tr>
                        ))}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          )}
        </>
      )}
    </div>
  );
};

export default defineFrontComponent({
  universalIdentifier: FRONT.TIME_REPORT,
  name: 'time-report',
  description: 'Informe de horas imputadas por técnico, empresa, ticket o tarea entre dos fechas.',
  component: TimeReport,
});
