import { describe, expect, it } from 'vitest';

import { normalizeTimeEntry, totalHours } from 'src/lib/time-entries';

const S = '2026-12-17T09:00:00.000Z';

describe('normalizeTimeEntry', () => {
  it('cronómetro en marcha: sin fin, en marcha y 0 horas', () => {
    expect(normalizeTimeEntry({ startedAt: S, source: 'TIMER' }, ['startedAt'])).toEqual({
      hours: 0,
      isRunning: true,
    });
  });

  it('cronómetro parado: minutos y horas desde inicio y fin', () => {
    const patch = normalizeTimeEntry(
      { startedAt: S, endedAt: '2026-12-17T10:30:00.000Z', source: 'TIMER', isRunning: true, minutes: null },
      ['endedAt'],
    );
    expect(patch).toEqual({ minutes: 90, hours: 1.5, isRunning: false });
  });

  it('manual con minutos: calcula el fin', () => {
    const patch = normalizeTimeEntry({ startedAt: S, minutes: 45, source: 'MANUAL' }, ['startedAt', 'minutes']);
    expect(patch).toEqual({ endedAt: '2026-12-17T09:45:00.000Z', hours: 0.75 });
  });

  it('editar los minutos mueve el fin', () => {
    const patch = normalizeTimeEntry(
      { startedAt: S, endedAt: '2026-12-17T09:45:00.000Z', minutes: 120, hours: 0.75, source: 'MANUAL' },
      ['minutes'],
    );
    expect(patch).toEqual({ endedAt: '2026-12-17T11:00:00.000Z', hours: 2 });
  });

  it('editar el fin recalcula los minutos', () => {
    const patch = normalizeTimeEntry(
      { startedAt: S, endedAt: '2026-12-17T09:20:00.000Z', minutes: 45, hours: 0.75, source: 'MANUAL' },
      ['endedAt'],
    );
    expect(patch).toEqual({ minutes: 20, hours: 0.33 });
  });

  it('ya cuadrada: no cambia nada', () => {
    expect(
      normalizeTimeEntry(
        { startedAt: S, endedAt: '2026-12-17T09:30:00.000Z', minutes: 30, hours: 0.5, isRunning: false },
        ['name'],
      ),
    ).toEqual({});
  });

  it('sin inicio: usa la fecha de creación', () => {
    const patch = normalizeTimeEntry({ createdAt: S, minutes: 60 }, ['minutes']);
    expect(patch.startedAt).toBe(S);
    expect(patch.endedAt).toBe('2026-12-17T10:00:00.000Z');
  });

  it('fin antes del inicio: lo iguala', () => {
    const patch = normalizeTimeEntry({ startedAt: S, endedAt: '2026-12-17T08:00:00.000Z' }, ['endedAt']);
    expect(patch).toEqual({ endedAt: S, minutes: 0, hours: 0 });
  });
});

describe('totalHours', () => {
  it('suma solo las cerradas', () => {
    expect(
      totalHours([
        { endedAt: 'x', minutes: 30 },
        { endedAt: 'x', minutes: 50 },
        { endedAt: null, isRunning: true, minutes: null },
      ]),
    ).toBe(1.33);
  });
});

import { entryMinutes, formatClock, formatMinutes, presetRange } from 'src/lib/time-format';

describe('formatos de tiempo', () => {
  it('formatMinutes', () => {
    expect(formatMinutes(30)).toBe('30 min');
    expect(formatMinutes(95)).toBe('1 h 35 min');
    expect(formatMinutes(120)).toBe('2 h');
  });
  it('formatClock', () => {
    expect(formatClock(3_725_000)).toBe('01:02:05');
  });
  it('entryMinutes en marcha usa ahora', () => {
    const now = Date.parse('2026-12-17T10:00:00Z');
    expect(entryMinutes({ startedAt: '2026-12-17T09:30:00Z', endedAt: null }, now)).toBe(30);
    expect(entryMinutes({ startedAt: '2026-12-17T09:30:00Z', endedAt: '2026-12-17T09:40:00Z', minutes: 10 }, now)).toBe(10);
  });
  it('presetRange semana empieza en lunes', () => {
    expect(presetRange('week', new Date(2026, 11, 17))).toEqual(['2026-12-14', '2026-12-20']);
    expect(presetRange('lastMonth', new Date(2026, 0, 10))).toEqual(['2025-12-01', '2025-12-31']);
  });
});
