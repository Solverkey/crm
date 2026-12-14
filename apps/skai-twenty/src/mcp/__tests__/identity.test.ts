import { describe, expect, it, vi } from 'vitest';

vi.mock('src/lib/twenty', () => ({ listRecords: vi.fn(), relationId: (r: any, f: string) => r?.[`${f}Id`] }));

import { pickIdentity } from 'src/mcp/identity';

const person = (id: string, companyId?: string, companyName?: string) => ({
  id,
  companyId,
  company: companyId ? { id: companyId, name: companyName } : undefined,
});

describe('pickIdentity', () => {
  it('sin fichas no identifica', () => {
    expect(pickIdentity([])).toEqual({});
  });

  it('una sola empresa: elige su ficha aunque haya otra sin empresa', () => {
    const r = pickIdentity([person('p0'), person('p1', 'c1', 'Clínica Sonrisas')]);
    expect(r.person?.id).toBe('p1');
    expect(r.options).toBeUndefined();
  });

  it('ninguna con empresa: la primera', () => {
    expect(pickIdentity([person('p0'), person('p2')]).person?.id).toBe('p0');
  });

  it('varias empresas sin pista: pide elegir y no da ninguna ficha', () => {
    const r = pickIdentity([person('p1', 'c1', 'Clínica Sonrisas'), person('p2', 'c2', 'Asesoría Rioja')]);
    expect(r.person).toBeUndefined();
    expect(r.options?.map((o) => o.companyName)).toEqual(['Clínica Sonrisas', 'Asesoría Rioja']);
  });

  it('varias empresas: la pista por nombre (sin tildes, parcial) o por id decide', () => {
    const people = [person('p1', 'c1', '[DEMO] Clínica Dental Sonrisas'), person('p2', 'c2', '[DEMO] Asesoría Rioja')];
    expect(pickIdentity(people, 'la clinica dental sonrisas').person?.id).toBe('p1');
    expect(pickIdentity(people, 'asesoria').person?.id).toBe('p2');
    expect(pickIdentity(people, 'c2').person?.id).toBe('p2');
  });

  it('pista que no encaja o ambigua: vuelve a pedir', () => {
    const people = [person('p1', 'c1', 'Rioja Motor'), person('p2', 'c2', 'Asesoría Rioja')];
    expect(pickIdentity(people, 'otra cosa').person).toBeUndefined();
    expect(pickIdentity(people, 'rioja').options).toHaveLength(2);
  });
});
