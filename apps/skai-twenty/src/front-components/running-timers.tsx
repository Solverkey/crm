import { useCallback, useEffect, useMemo, useState } from 'react';

import { RestApiClient } from 'twenty-client-sdk/rest';
import { AppPath, enqueueSnackbar, navigate, useUserId } from 'twenty-sdk/front-component';
import { defineFrontComponent } from 'twenty-sdk/define';
import { MainButton } from 'twenty-ui/components/input';
import { IconExternalLink, IconPlayerPause } from 'twenty-ui/icon';
import { Banner, Loader } from 'twenty-ui/primitives/feedback';
import { Button } from 'twenty-ui/primitives/input';
import { Heading, Text } from 'twenty-ui/primitives/typography';
import { useTheme } from 'twenty-ui/theme';

import { FRONT } from 'src/constants/ids';
import { entryMinutes, formatClock, formatDateTime, formatMinutes } from 'src/lib/time-format';
import { syncTimerIndicator } from 'src/lib/timer-reminder';

// Panel «Cronómetro» (botón fijo arriba a la derecha): tu cronómetro en marcha
// con el contador y Pausar, desde cualquier página. Debajo, los del equipo.
// Al abrirlo también cuadra el aviso del menú lateral con lo que hay en marcha.

type Member = { id: string; userId?: string; name?: { firstName?: string; lastName?: string } };
type Entry = {
  id: string;
  name?: string;
  startedAt?: string | null;
  endedAt?: string | null;
  minutes?: number | null;
  technicianId?: string | null;
  taskId?: string | null;
  task?: { id?: string; title?: string | null } | null;
};

const memberName = (m?: Member) =>
  [m?.name?.firstName, m?.name?.lastName].filter(Boolean).join(' ').trim() || 'Sin nombre';
const errorText = (e: unknown) => (e instanceof Error ? e.message : String(e));

const RunningTimers = () => {
  const theme = useTheme();
  const userId = useUserId();
  const api = useMemo(() => new RestApiClient(), []);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>();
  const [members, setMembers] = useState<Member[]>([]);
  const [running, setRunning] = useState<Entry[]>([]);
  const [busy, setBusy] = useState(false);
  const [now, setNow] = useState(Date.now());

  const me = members.find((m) => m.userId && m.userId === userId);

  const load = useCallback(async () => {
    setError(undefined);
    try {
      const [membersRes, runningRes] = await Promise.all([
        api.get<{ data?: { workspaceMembers?: Member[] } }>('/rest/workspaceMembers', {
          query: { depth: 0, limit: 200 },
        }),
        api.get<{ data?: { timeEntries?: Entry[] } }>('/rest/timeEntries', {
          query: { depth: 1, limit: 50, filter: 'isRunning[eq]:true', order_by: 'startedAt[AscNullsLast]' },
        }),
      ]);
      const list = membersRes?.data?.workspaceMembers ?? [];
      const entries = runningRes?.data?.timeEntries ?? [];
      setMembers(list);
      setRunning(entries);

      // El botón de reloj, igual que la realidad (por si se paró desde otro sitio).
      void syncTimerIndicator(entries.length > 0);
    } catch (e) {
      setError(errorText(e));
    } finally {
      setLoading(false);
    }
  }, [api, userId]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (running.length === 0) return undefined;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [running.length]);

  const mine = running.filter((e) => me && e.technicianId === me.id);
  const others = running.filter((e) => !me || e.technicianId !== me.id);
  const byMember = new Map(members.map((m) => [m.id, m]));

  // Al pulsar Pausar el cronómetro desaparece al momento (y el botón de reloj
  // vuelve a reposo si era el último); si la pausa falla, vuelve con el error.
  const stop = async (entry: Entry) => {
    const endedAt = new Date().toISOString();
    const remaining = running.filter((e) => e.id !== entry.id);
    setRunning(remaining);
    setBusy(true);
    try {
      await api.patch(`/rest/timeEntries/${entry.id}`, { endedAt });
      enqueueSnackbar({ message: `Imputado ${formatMinutes(entryMinutes({ ...entry, endedAt }))}`, variant: 'success' });
      void syncTimerIndicator(remaining.length > 0);
      void load();
    } catch (e) {
      setRunning((current) => (current.some((x) => x.id === entry.id) ? current : [...current, entry]));
      enqueueSnackbar({ message: `No se ha podido pausar: ${errorText(e)}`, variant: 'error' });
    } finally {
      setBusy(false);
    }
  };

  const openTask = (entry: Entry) => {
    const id = entry.taskId ?? entry.task?.id;
    if (id) void navigate(AppPath.RecordShowPage, { objectNameSingular: 'task', objectRecordId: id });
  };

  if (loading) {
    return (
      <div style={{ padding: theme.spacing['4'], display: 'flex', justifyContent: 'center' }}>
        <Loader />
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing['4'],
        padding: theme.spacing['4'],
        minWidth: 0,
        boxSizing: 'border-box',
      }}
    >
      {error && <Banner status="error">No se han podido cargar los cronómetros: {error}</Banner>}

      {mine.length === 0 ? (
        <Text size="sm" color="secondary">
          No tienes ningún cronómetro en marcha. Se inicia desde la pestaña «Tiempo» de una tarea.
        </Text>
      ) : (
        mine.map((e) => (
          <div
            key={e.id}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: theme.spacing['2'],
              padding: theme.spacing['3'],
              borderRadius: theme.border.radius.md,
              border: `1px solid ${theme.border.color.medium}`,
              background: theme.background.secondary,
            }}
          >
            <Text size="sm" color="secondary">
              En marcha desde {formatDateTime(e.startedAt).slice(11)}
            </Text>
            <Heading size="md" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {formatClock(now - Date.parse(e.startedAt ?? ''))}
            </Heading>
            <Text size="sm" weight="medium" style={{ overflowWrap: 'anywhere' }}>
              {e.task?.title ?? e.name}
            </Text>
            {e.name && e.name !== e.task?.title && (
              <Text size="xs" color="secondary" style={{ overflowWrap: 'anywhere' }}>
                {e.name}
              </Text>
            )}
            <div style={{ display: 'flex', gap: theme.spacing['2'], flexWrap: 'wrap' }}>
              <MainButton
                startIcon={<IconPlayerPause size={16} />}
                disabled={busy}
                loading={busy}
                onClick={() => stop(e)}
              >
                Pausar
              </MainButton>
              <Button variant="outline" startIcon={<IconExternalLink size={16} />} onClick={() => openTask(e)}>
                Abrir tarea
              </Button>
            </div>
          </div>
        ))
      )}

      {others.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing['2'] }}>
          <Text size="sm" weight="medium">
            En marcha en el equipo
          </Text>
          {others.map((e) => (
            <div key={e.id} style={{ display: 'flex', gap: theme.spacing['2'], flexWrap: 'wrap', alignItems: 'baseline' }}>
              <Text size="sm" style={{ fontVariantNumeric: 'tabular-nums' }}>
                {formatClock(now - Date.parse(e.startedAt ?? ''))}
              </Text>
              <Text size="sm" color="secondary">
                {memberName(byMember.get(e.technicianId ?? ''))}
              </Text>
              <Text size="sm" style={{ overflowWrap: 'anywhere' }}>
                {e.task?.title ?? e.name}
              </Text>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default defineFrontComponent({
  universalIdentifier: FRONT.RUNNING_TIMERS,
  name: 'running-timers',
  description: 'Cronómetro en marcha del usuario (contador y Pausar) desde cualquier página.',
  component: RunningTimers,
});
