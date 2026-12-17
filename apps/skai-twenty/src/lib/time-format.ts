// Formatos y rangos de fechas de las imputaciones de horas (hora local del navegador).

const pad = (n: number) => String(n).padStart(2, '0');

// 95 → «1 h 35 min»; 30 → «30 min»; 120 → «2 h».
export const formatMinutes = (minutes: number): string => {
  const m = Math.max(0, Math.round(minutes));
  const h = Math.floor(m / 60);
  const rest = m % 60;
  if (h === 0) return `${rest} min`;
  return rest === 0 ? `${h} h` : `${h} h ${rest} min`;
};

// Horas con coma decimal: 1.5 → «1,50».
export const formatHours = (hours: number): string =>
  hours.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// Cronómetro: 3725000 ms → «01:02:05».
export const formatClock = (ms: number): string => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
};

// Fecha local en formato de input (AAAA-MM-DD).
export const isoDate = (d: Date): string => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const formatDateTime = (iso?: string | null): string => {
  if (!iso) return '';
  const d = new Date(iso);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

// Fecha y hora locales (AAAA-MM-DD + HH:MM) a ISO UTC.
export const localToIso = (date: string, time = '00:00'): string | undefined => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date.trim());
  const t = /^(\d{1,2}):(\d{2})$/.exec(time.trim());
  if (!m || !t) return undefined;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(t[1]), Number(t[2]));
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString();
};

// Duración de una imputación en minutos: la guardada o, si sigue en marcha o
// aún no se ha calculado, la que sale del inicio y el fin (o de ahora).
export const entryMinutes = (
  entry: { startedAt?: string | null; endedAt?: string | null; minutes?: number | null },
  now = Date.now(),
): number => {
  if (entry.endedAt && typeof entry.minutes === 'number') return entry.minutes;
  const start = entry.startedAt ? Date.parse(entry.startedAt) : NaN;
  if (Number.isNaN(start)) return entry.minutes ?? 0;
  const end = entry.endedAt ? Date.parse(entry.endedAt) : now;
  return Math.max(0, (end - start) / 60_000);
};

export type RangePreset = 'today' | 'week' | 'month' | 'lastMonth' | 'year';

// Rango [desde, hasta] en fechas locales AAAA-MM-DD (ambos incluidos).
export const presetRange = (preset: RangePreset, today = new Date()): [string, string] => {
  const y = today.getFullYear();
  const m = today.getMonth();
  switch (preset) {
    case 'today':
      return [isoDate(today), isoDate(today)];
    case 'week': {
      const monday = new Date(y, m, today.getDate() - ((today.getDay() + 6) % 7));
      return [isoDate(monday), isoDate(new Date(y, m, monday.getDate() + 6))];
    }
    case 'month':
      return [isoDate(new Date(y, m, 1)), isoDate(new Date(y, m + 1, 0))];
    case 'lastMonth':
      return [isoDate(new Date(y, m - 1, 1)), isoDate(new Date(y, m, 0))];
    case 'year':
      return [isoDate(new Date(y, 0, 1)), isoDate(new Date(y, 11, 31))];
  }
};

// Límites UTC del rango local: desde las 00:00 del primer día hasta las 00:00 del día siguiente al último.
export const rangeBounds = (from: string, to: string): [string, string] | undefined => {
  const start = localToIso(from, '00:00');
  const endDay = localToIso(to, '00:00');
  if (!start || !endDay) return undefined;
  const end = new Date(Date.parse(endDay));
  end.setDate(end.getDate() + 1);
  return [start, end.toISOString()];
};

// Minutos que la zona horaria va por delante de UTC en un instante (Madrid: 60 o 120).
const tzOffsetMinutes = (t: number, timeZone: string): number => {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(new Date(t));
  const v = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const asUtc = Date.UTC(v('year'), v('month') - 1, v('day'), v('hour'), v('minute'), v('second'));
  return Math.round((asUtc - Math.floor(t / 1000) * 1000) / 60_000);
};

// Fecha y hora de una zona (por defecto Madrid) a ISO UTC. Para el servidor,
// que corre en UTC: así «el 17/12» es el día de Madrid, no el de UTC.
export const zonedToIso = (
  date: string,
  time = '00:00',
  timeZone = 'Europe/Madrid',
): string | undefined => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date.trim());
  const t = /^(\d{1,2}):(\d{2})$/.exec(time.trim());
  if (!m || !t) return undefined;
  const guess = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(t[1]), Number(t[2]));
  if (Number.isNaN(guess)) return undefined;
  let result = guess - tzOffsetMinutes(guess, timeZone) * 60_000;
  result = guess - tzOffsetMinutes(result, timeZone) * 60_000;
  return new Date(result).toISOString();
};

// Día de hoy (AAAA-MM-DD) en una zona.
export const todayIn = (timeZone = 'Europe/Madrid', now = new Date()): string =>
  new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);

// Límites UTC de un rango de días de una zona: [00:00 del primero, 00:00 del día siguiente al último).
export const zonedRangeBounds = (
  from: string,
  to: string,
  timeZone = 'Europe/Madrid',
): [string, string] | undefined => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(to.trim());
  if (!m) return undefined;
  const next = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]) + 1));
  const nextDay = next.toISOString().slice(0, 10);
  const start = zonedToIso(from, '00:00', timeZone);
  const end = zonedToIso(nextDay, '00:00', timeZone);
  return start && end ? [start, end] : undefined;
};

// Horas con 2 decimales como número (para respuestas de la API).
export const minutesToHoursLabel = (minutes: number): number => Math.round((minutes / 60) * 100) / 100;
