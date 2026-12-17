// Reglas de las imputaciones de horas (sin llamadas a la API, para poder probarlas).

type Row = Record<string, any>;

const ms = (value: unknown): number | undefined => {
  if (typeof value !== 'string' || !value) return undefined;
  const t = Date.parse(value);
  return Number.isFinite(t) ? t : undefined;
};

const num = (value: unknown): number | undefined =>
  typeof value === 'number' && Number.isFinite(value) ? value : undefined;

export const minutesToHours = (minutes: number): number => Math.round((minutes / 60) * 100) / 100;

// Campos que hay que corregir en una imputación para que inicio, fin, minutos,
// horas y «en marcha» cuadren. `changed` son los campos que acaba de tocar
// quien la ha creado o editado (en una creación, los que traía rellenos).
export const normalizeTimeEntry = (
  entry: Row,
  changed: string[],
  now: Date = new Date(),
): Row => {
  const patch: Row = {};
  let start = ms(entry.startedAt);
  let end = ms(entry.endedAt);
  let minutes = num(entry.minutes);

  if (start === undefined) {
    start = ms(entry.createdAt) ?? now.getTime();
    patch.startedAt = new Date(start).toISOString();
  }

  const minutesTouched = changed.includes('minutes') && minutes !== undefined;
  const timesTouched = changed.includes('startedAt') || changed.includes('endedAt');

  const consistent =
    end !== undefined && minutes !== undefined && Math.round((end - start) / 60_000) === Math.round(minutes);

  if (minutesTouched && !consistent && !(changed.includes('endedAt') && end !== undefined)) {
    // Se han escrito los minutos a mano: el fin se mueve para cuadrar.
    minutes = Math.max(0, Math.round(minutes!));
    end = start + minutes * 60_000;
    patch.endedAt = new Date(end).toISOString();
  } else if (minutesTouched && consistent) {
    // Minutos ya calculados a partir del inicio y el fin (p. ej. por la propia app): nada que mover.
  } else if (end !== undefined && (timesTouched || minutes === undefined || entry.source === 'TIMER')) {
    if (end < start) {
      end = start;
      patch.endedAt = new Date(end).toISOString();
    }
    minutes = Math.round((end - start) / 60_000);
  }

  if (minutes !== undefined && minutes !== num(entry.minutes)) patch.minutes = minutes;
  const hours = end === undefined ? 0 : minutesToHours(minutes ?? 0);
  if (num(entry.hours) !== hours) patch.hours = hours;
  const running = end === undefined;
  if (Boolean(entry.isRunning) !== running) patch.isRunning = running;
  return patch;
};

// Horas totales de unas imputaciones: solo las cerradas (las que están en marcha
// se suman al pararlas).
export const totalHours = (entries: Row[]): number =>
  minutesToHours(
    entries
      .filter((e) => e.endedAt && !e.isRunning)
      .reduce((sum, e) => sum + (num(e.minutes) ?? 0), 0),
  );
