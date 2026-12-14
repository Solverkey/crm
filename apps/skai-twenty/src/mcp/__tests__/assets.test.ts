import { describe, expect, it, vi } from 'vitest';

vi.mock('src/lib/twenty', () => ({ listRecords: vi.fn(), relationId: (r: any, f: string) => r?.[`${f}Id`] }));

import { assetLabel, rankAssets, resolveAsset, searchTerms, type CompanyAsset } from 'src/mcp/assets';
import { canRead, excerpt } from 'src/mcp/knowledge';

const item = (id: string, asset: Record<string, unknown>, haystack: string, isCallerLine = false): CompanyAsset => ({
  id,
  asset: { id, ...asset },
  haystack,
  isCallerLine,
});

const pbx = item('a1', { name: 'Centralita Meetip', site: 'Logroño' }, 'centralita meetip logrono telefono ip centralita meetip voip llamadas extensiones telefono | telefonia linea operador fijo linea fija');
const fibre = item('a2', { name: 'Fibra 1 Gb oficina', site: 'Logroño' }, 'fibra 1 gb oficina logrono fibra | internet fibra conexion router wifi navegar telefonia linea operador fijo linea fija');
const mobile = item('a3', { name: 'Línea móvil', telcoType: 'MOBILE', mobileNumber: '621200974', serialNumber: 'SN12345' }, 'linea movil sn12345 621200974 | movil linea movil sim llamadas', true);

describe('searchTerms', () => {
  it('quita acentos y palabras vacías y añade sinónimos', () => {
    const terms = searchTerms('No funciona la centralita');
    expect(terms).toContain('centralita');
    expect(terms).toContain('pbx');
    expect(terms).not.toContain('funciona');
  });
});

describe('rankAssets', () => {
  it('encuentra la centralita por cómo lo dice la gente', () => {
    expect(rankAssets([fibre, pbx, mobile], 'no me entran llamadas en la centralita')[0].item.id).toBe('a1');
  });
  it('con «teléfono de la oficina» elige la centralita, no la fibra', () => {
    expect(rankAssets([fibre, pbx, mobile], 'no me entran llamadas en el teléfono de la oficina')[0].item.id).toBe('a1');
  });
  it('encuentra la fibra si dice que no tiene internet', () => {
    expect(rankAssets([pbx, fibre, mobile], 'no tenemos internet en la oficina')[0].item.id).toBe('a2');
  });
  it('un número de teléfono dicho por la persona manda', () => {
    expect(rankAssets([pbx, fibre, mobile], 'el 621 20 09 74')[0].item.id).toBe('a3');
  });
});

describe('assetLabel', () => {
  it('no enseña el número completo ni el de serie', () => {
    const label = assetLabel(mobile);
    expect(label).toContain('acabado en 974');
    expect(label).not.toContain('621200974');
    expect(label).not.toContain('SN12345');
  });
});

describe('resolveAsset', () => {
  it('acepta el id o el nombre', () => {
    expect(resolveAsset([pbx, fibre], 'a2')?.id).toBe('a2');
    expect(resolveAsset([pbx, fibre], 'centralita meetip')?.id).toBe('a1');
    expect(resolveAsset([pbx, fibre], 'otra')).toBeUndefined();
  });
});

describe('canRead', () => {
  const caller = { channel: 'PHONE', companyId: 'c1' } as any;
  const base = { status: 'PUBLISHED', visibility: 'PUBLIC' };
  it('deja lo general y lo de su cuenta o sus activos', () => {
    expect(canRead(base, caller, [pbx])).toBe(true);
    expect(canRead({ ...base, companyId: 'c1' }, caller, [pbx])).toBe(true);
    expect(canRead({ ...base, assetId: 'a1' }, caller, [pbx])).toBe(true);
  });
  it('bloquea lo de otra cuenta, otro activo, interno o sin publicar', () => {
    expect(canRead({ ...base, companyId: 'c2' }, caller, [pbx])).toBe(false);
    expect(canRead({ ...base, assetId: 'zz' }, caller, [pbx])).toBe(false);
    expect(canRead({ ...base, visibility: 'INTERNAL' }, caller, [pbx])).toBe(false);
    expect(canRead({ ...base, status: 'DRAFT' }, caller, [pbx])).toBe(false);
  });
});

describe('excerpt', () => {
  it('de un manual largo saca el apartado pedido', () => {
    const manual = [
      '# Instalación\n' + 'texto de instalación '.repeat(60),
      '# Desvío de llamadas\nPulsa *21* y el número para desviar las llamadas.',
      '# Buzón de voz\n' + 'texto del buzón '.repeat(60),
    ].join('\n\n');
    const out = excerpt(manual, searchTerms('desvío de llamadas'), 300);
    expect(out).toContain('*21*');
    expect(out.length).toBeLessThan(400);
  });
});
