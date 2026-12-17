import { useCallback, useEffect, useMemo, useState } from 'react';

import { RestApiClient } from 'twenty-client-sdk/rest';
import {
  enqueueSnackbar,
  openCommandConfirmationModal,
  useRecordId,
  useUserId,
} from 'twenty-sdk/front-component';
import { defineFrontComponent } from 'twenty-sdk/define';
import { IconButton, MainButton } from 'twenty-ui/components/input';
import { IconPlayerPause, IconPlayerPlay, IconPlus, IconTrash } from 'twenty-ui/icon';
import { Tag } from 'twenty-ui/primitives/data-display';
import { Banner, Loader } from 'twenty-ui/primitives/feedback';
import { Button, Field, Input, Select } from 'twenty-ui/primitives/input';
import { Heading, Text } from 'twenty-ui/primitives/typography';
import { useTheme } from 'twenty-ui/theme';

import { FRONT } from 'src/constants/ids';
import {
  entryMinutes,
  formatClock,
  formatDateTime,
  formatMinutes,
  isoDate,
  localToIso,
} from 'src/lib/time-format';
import { refreshTimerIndicator, syncTimerIndicator } from 'src/lib/timer-reminder';

// Pestaña «Tiempo» de la tarea: cronómetro (iniciar / pausar) del usuario
// conectado, imputación manual y lista de lo imputado. Cada tramo es una
// «Imputación de horas»; la app las suma en la tarea y en su ticket.

type Member = { id: string; userId?: string; name?: { firstName?: string; lastName?: string } };
type Entry = {
  id: string;
  name?: string;
  startedAt?: string | null;
  endedAt?: string | null;
  minutes?: number | null;
  source?: 'TIMER' | 'MANUAL';
  technicianId?: string | null;
};
type Task = { id: string; title?: string };

const memberName = (m?: Member) =>
  [m?.name?.firstName, m?.name?.lastName].filter(Boolean).join(' ').trim() || 'Sin nombre';

const errorText = (e: unknown) => (e instanceof Error ? e.message : String(e));

const TaskTime = () => {
  const theme = useTheme();
  const taskId = useRecordId();
  const userId = useUserId();
  const api = useMemo(() => new RestApiClient(), []);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>();
  const [task, setTask] = useState<Task>();
  const [members, setMembers] = useState<Member[]>([]);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [busy, setBusy] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [concept, setConcept] = useState('');

  // Imputación manual.
  const [manualDate, setManualDate] = useState(isoDate(new Date()));
  const [manualTime, setManualTime] = useState('09:00');
  const [manualHours, setManualHours] = useState('');
  const [manualMinutes, setManualMinutes] = useState('');
  const [manualTech, setManualTech] = useState<string>();

  const me = members.find((m) => m.userId && m.userId === userId);

  const load = useCallback(async () => {
    if (!taskId) return;
    setError(undefined);
    try {
      const [taskRes, membersRes, entriesRes] = await Promise.all([
        api.get<{ data?: { task?: Task } }>(`/rest/tasks/${taskId}`, { query: { depth: 0 } }),
        api.get<{ data?: { workspaceMembers?: Member[] } }>('/rest/workspaceMembers', {
          query: { depth: 0, limit: 200 },
        }),
        api.get<{ data?: { timeEntries?: Entry[] } }>('/rest/timeEntries', {
          query: {
            depth: 0,
            limit: 200,
            filter: `taskId[eq]:${taskId}`,
            order_by: 'startedAt[DescNullsFirst]',
          },
        }),
      ]);
      setTask(taskRes?.data?.task);
      setMembers(membersRes?.data?.workspaceMembers ?? []);
      setEntries(entriesRes?.data?.timeEntries ?? []);
    } catch (e) {
      setError(errorText(e));
    } finally {
      setLoading(false);
    }
  }, [api, taskId]);

  useEffect(() => {
    void load();
  }, [load]);

  const running = entries.find((e) => !e.endedAt && me && e.technicianId === me.id);
  const othersRunning = entries.filter((e) => !e.endedAt && (!me || e.technicianId !== me.id));

  // El reloj solo corre mientras haya algún cronómetro en marcha.
  const anyRunning = entries.some((e) => !e.endedAt);
  useEffect(() => {
    if (!anyRunning) return undefined;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [anyRunning]);

  const totalMinutes = entries.reduce((sum, e) => sum + entryMinutes(e, now), 0);
  const byMember = new Map(members.map((m) => [m.id, m]));

  const start = async () => {
    if (!taskId || !me) return;
    setBusy(true);
    try {
      await api.post('/rest/timeEntries', {
        name: (concept.trim() || task?.title || 'Trabajo').slice(0, 200),
        startedAt: new Date().toISOString(),
        source: 'TIMER',
        taskId,
        technicianId: me.id,
      });
      setConcept('');
      enqueueSnackbar({ message: 'Cronómetro en marcha', variant: 'success' });
      void syncTimerIndicator(true);
      await load();
    } catch (e) {
      enqueueSnackbar({ message: `No se ha podido iniciar: ${errorText(e)}`, variant: 'error' });
    } finally {
      setBusy(false);
    }
  };

  // La pausa se ve al momento (deja de contar); si falla, vuelve a contar con el error.
  const stop = async (entry: Entry) => {
    const endedAt = new Date().toISOString();
    const minutes = entryMinutes({ ...entry, endedAt, minutes: null });
    setEntries((list) => list.map((e) => (e.id === entry.id ? { ...e, endedAt, minutes } : e)));
    setBusy(true);
    try {
      await api.patch(`/rest/timeEntries/${entry.id}`, { endedAt });
      void refreshTimerIndicator(api);
      enqueueSnackbar({ message: `Imputado ${formatMinutes(minutes)}`, variant: 'success' });
      void load();
    } catch (e) {
      setEntries((list) => list.map((x) => (x.id === entry.id ? entry : x)));
      enqueueSnackbar({ message: `No se ha podido pausar: ${errorText(e)}`, variant: 'error' });
    } finally {
      setBusy(false);
    }
  };

  const manualTotal = (Number(manualHours.replace(',', '.')) || 0) * 60 + (Number(manualMinutes) || 0);

  const addManual = async () => {
    if (!taskId) return;
    const startedAt = localToIso(manualDate, manualTime || '09:00');
    const technicianId = manualTech ?? me?.id;
    if (!startedAt) {
      enqueueSnackbar({ message: 'Revisa la fecha (AAAA-MM-DD) y la hora (HH:MM).', variant: 'error' });
      return;
    }
    if (manualTotal <= 0) {
      enqueueSnackbar({ message: 'Indica cuántas horas o minutos.', variant: 'error' });
      return;
    }
    const minutes = Math.round(manualTotal);
    setBusy(true);
    try {
      await api.post('/rest/timeEntries', {
        name: (concept.trim() || task?.title || 'Trabajo').slice(0, 200),
        startedAt,
        endedAt: new Date(Date.parse(startedAt) + minutes * 60_000).toISOString(),
        minutes,
        source: 'MANUAL',
        taskId,
        ...(technicianId ? { technicianId } : {}),
      });
      setManualHours('');
      setManualMinutes('');
      setConcept('');
      enqueueSnackbar({ message: `Imputado ${formatMinutes(minutes)}`, variant: 'success' });
      await load();
    } catch (e) {
      enqueueSnackbar({ message: `No se ha podido imputar: ${errorText(e)}`, variant: 'error' });
    } finally {
      setBusy(false);
    }
  };

  const remove = async (entry: Entry) => {
    const answer = await openCommandConfirmationModal({
      title: 'Borrar imputación',
      subtitle: `Se quitarán ${formatMinutes(entryMinutes(entry))} del ${formatDateTime(entry.startedAt)} (${entry.name ?? 'sin concepto'}). Queda en la papelera.`,
      confirmButtonText: 'Borrar',
      confirmButtonAccent: 'danger',
    });
    if (answer !== 'confirm') return;
    setBusy(true);
    try {
      await api.delete(`/rest/timeEntries/${entry.id}`, { query: { soft_delete: true } });
      enqueueSnackbar({ message: 'Imputación borrada', variant: 'success' });
      await load();
    } catch (e) {
      enqueueSnackbar({ message: `No se ha podido borrar: ${errorText(e)}`, variant: 'error' });
    } finally {
      setBusy(false);
    }
  };

  const pad = theme.spacing['4'];

  if (!taskId) {
    return (
      <div style={{ padding: pad }}>
        <Banner status="info">Abre una tarea para imputar horas.</Banner>
      </div>
    );
  }
  if (loading) {
    return (
      <div style={{ padding: pad, display: 'flex', justifyContent: 'center' }}>
        <Loader />
      </div>
    );
  }

  const memberItems = members.map((m) => ({ value: m.id, label: memberName(m) }));
  const techValue = manualTech ?? me?.id ?? null;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing['4'],
        padding: pad,
        minWidth: 0,
        boxSizing: 'border-box',
      }}
    >
      {error && <Banner status="error">No se han podido cargar las horas: {error}</Banner>}
      {!me && (
        <Banner status="warning">
          No encuentro tu usuario entre los miembros del CRM: puedes imputar a mano eligiendo el técnico.
        </Banner>
      )}

      <div style={{ display: 'flex', alignItems: 'baseline', gap: theme.spacing['3'], flexWrap: 'wrap' }}>
        <Heading size="md">{formatMinutes(totalMinutes)}</Heading>
        <Text size="sm" color="secondary">
          imputados en esta tarea · {entries.length} {entries.length === 1 ? 'registro' : 'registros'}
        </Text>
      </div>

      <Field.Root>
        <Field.Label>Concepto (opcional)</Field.Label>
        <Input
          value={concept}
          placeholder={task?.title ? `Por defecto: ${task.title}` : 'Qué has hecho'}
          onValueChange={(value) => setConcept(value)}
        />
      </Field.Root>

      <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing['3'], flexWrap: 'wrap' }}>
        {running ? (
          <>
            <MainButton
              startIcon={<IconPlayerPause size={16} />}
              disabled={busy}
              loading={busy}
              onClick={() => stop(running)}
            >
              Pausar
            </MainButton>
            <Text size="lg" weight="medium" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {formatClock(now - Date.parse(running.startedAt ?? ''))}
            </Text>
            <Text size="sm" color="secondary">
              desde las {formatDateTime(running.startedAt).slice(11)}
            </Text>
          </>
        ) : (
          <MainButton
            startIcon={<IconPlayerPlay size={16} />}
            disabled={busy || !me}
            loading={busy}
            onClick={start}
          >
            Iniciar
          </MainButton>
        )}
        <Text size="xs" color="tertiary">
          Al iniciar se para cualquier otro cronómetro tuyo.
        </Text>
      </div>

      {othersRunning.map((e) => (
        <Banner key={e.id} status="info">
          {memberName(byMember.get(e.technicianId ?? ''))} tiene el cronómetro en marcha:{' '}
          {formatClock(now - Date.parse(e.startedAt ?? ''))}
        </Banner>
      ))}

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing['3'],
          paddingTop: theme.spacing['3'],
          borderTop: `1px solid ${theme.border.color.light}`,
        }}
      >
        <Text size="md" weight="medium">
          Imputar a mano
        </Text>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
            gap: theme.spacing['3'],
          }}
        >
          <Field.Root>
            <Field.Label>Fecha</Field.Label>
            <Input type="date" value={manualDate} onValueChange={(v) => setManualDate(v)} />
          </Field.Root>
          <Field.Root>
            <Field.Label>Hora de inicio</Field.Label>
            <Input type="time" value={manualTime} onValueChange={(v) => setManualTime(v)} />
          </Field.Root>
          <Field.Root>
            <Field.Label>Horas</Field.Label>
            <Input
              inputMode="decimal"
              placeholder="0"
              value={manualHours}
              onValueChange={(v) => setManualHours(v.replace(/[^\d.,]/g, ''))}
            />
          </Field.Root>
          <Field.Root>
            <Field.Label>Minutos</Field.Label>
            <Input
              inputMode="numeric"
              placeholder="0"
              value={manualMinutes}
              onValueChange={(v) => setManualMinutes(v.replace(/\D/g, ''))}
            />
          </Field.Root>
          <Field.Root>
            <Field.Label>Técnico</Field.Label>
            <Select.Root
              items={memberItems}
              value={techValue}
              onValueChange={(value) => setManualTech((value as string) ?? undefined)}
            >
              <Select.Trigger>
                <Select.Value placeholder="Elige técnico" />
                <Select.Icon />
              </Select.Trigger>
              <Select.Portal>
                <Select.Positioner alignItemWithTrigger={false}>
                  <Select.Popup>
                    {memberItems.map((item) => (
                      <Select.Item key={item.value} value={item.value}>
                        <Select.ItemText>{item.label}</Select.ItemText>
                      </Select.Item>
                    ))}
                  </Select.Popup>
                </Select.Positioner>
              </Select.Portal>
            </Select.Root>
          </Field.Root>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing['3'], flexWrap: 'wrap' }}>
          <Button
            variant="outline"
            startIcon={<IconPlus size={16} />}
            disabled={busy || manualTotal <= 0}
            onClick={addManual}
          >
            Imputar {manualTotal > 0 ? formatMinutes(manualTotal) : ''}
          </Button>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing['2'],
          paddingTop: theme.spacing['3'],
          borderTop: `1px solid ${theme.border.color.light}`,
        }}
      >
        <Text size="md" weight="medium">
          Registros
        </Text>
        {entries.length === 0 && (
          <Text size="sm" color="secondary">
            Aún no hay horas imputadas en esta tarea.
          </Text>
        )}
        {entries.map((e) => (
          <div
            key={e.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: theme.spacing['3'],
              flexWrap: 'wrap',
              minWidth: 0,
            }}
          >
            <Text size="sm" style={{ minWidth: 120 }}>
              {formatDateTime(e.startedAt)}
            </Text>
            <Text size="sm" weight="medium" style={{ minWidth: 90, fontVariantNumeric: 'tabular-nums' }}>
              {e.endedAt ? formatMinutes(entryMinutes(e, now)) : formatClock(now - Date.parse(e.startedAt ?? ''))}
            </Text>
            <Text size="sm" color="secondary" style={{ minWidth: 120 }}>
              {memberName(byMember.get(e.technicianId ?? ''))}
            </Text>
            <Text size="sm" style={{ flex: 1, minWidth: 120, overflowWrap: 'anywhere' }}>
              {e.name}
            </Text>
            {!e.endedAt ? (
              <Tag color="green">En marcha</Tag>
            ) : (
              <Tag color={e.source === 'TIMER' ? 'green' : 'blue'}>
                {e.source === 'TIMER' ? 'Cronómetro' : 'Manual'}
              </Tag>
            )}
            <IconButton
              aria-label="Borrar imputación"
              tooltip="Borrar"
              variant="ghost"
              size="sm"
              disabled={busy}
              onClick={() => remove(e)}
            >
              <IconTrash size={16} />
            </IconButton>
          </div>
        ))}
      </div>
    </div>
  );
};

export default defineFrontComponent({
  universalIdentifier: FRONT.TASK_TIME,
  name: 'task-time',
  description: 'Cronómetro (iniciar / pausar) e imputación manual de horas de una tarea.',
  component: TaskTime,
});
