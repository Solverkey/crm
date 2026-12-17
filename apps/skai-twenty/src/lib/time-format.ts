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
