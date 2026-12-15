import { describe, expect, it } from 'vitest';

import { slaHours } from 'src/lib/tickets';

describe('slaHours', () => {
  const conectividad = { responseHours: 2, resolutionHours: 8 };

  it('un P1 no gana plazo por la categoría', () => {
    expect(slaHours('P1', conectividad)).toEqual({ response: 1, resolution: 4 });
  });

  it('la categoría acorta el plazo de los menos urgentes', () => {
    expect(slaHours('P4', conectividad)).toEqual({ response: 2, resolution: 8 });
    expect(slaHours('P2', { responseHours: 4, resolutionHours: 24 })).toEqual({ response: 4, resolution: 8 });
  });

  it('sin categoría o sin horas, la prioridad', () => {
    expect(slaHours('P3')).toEqual({ response: 8, resolution: 24 });
    expect(slaHours('P3', { responseHours: null, resolutionHours: 0 })).toEqual({ response: 8, resolution: 24 });
  });
});
