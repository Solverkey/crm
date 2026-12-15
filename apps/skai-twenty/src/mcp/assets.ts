import { phoneSearchKey } from 'src/lib/phone';
import { listRecords, relationId } from 'src/lib/twenty';
import type { Caller } from 'src/mcp/identity';

type Row = Record<string, any>;

export type CompanyAsset = {
  id: string;
  asset: Row;
  product?: Row;
  // Texto con el que se compara la descripción del problema. Incluye números
  // de serie y teléfonos para poder reconocerlos, pero nunca se devuelve.
  haystack: string;
  isCallerLine: boolean;
};

export const normalize = (text: unknown) =>
  String(text ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

const digits = (text: unknown) => String(text ?? '').replace(/\D/g, '');

// Cómo habla la gente de cada cosa, para encontrar el activo por la descripción.
export const CATEGORY_WORDS: Record<string, string> = {
  TELCO: 'telefonia linea operador',
  ISP: 'internet fibra conexion router ont wifi red navegar',
  CYBER: 'ciberseguridad antivirus firewall cortafuegos virus seguridad',
  NETWORKS: 'red redes wifi switch cableado punto de acceso',
  HARDWARE: 'equipo ordenador portatil pc impresora pantalla hardware',
  SOFTWARE: 'programa software aplicacion licencia',
  VIRTUALIZATION: 'servidor virtual maquina virtual nube',
  SKAI: 'skai asistente inteligencia artificial agente',
  HIO_POS: 'tpv caja punto de venta datafono',
  MAINTENANCE: 'mantenimiento',
  SUPPORT: 'soporte',
  MARKETING: 'marketing web',
  DEVELOPMENT: 'desarrollo web aplicacion',
};

const SYNONYMS: Record<string, string[]> = {
  centralita: ['centralita', 'pbx', 'meetip', 'voip', 'extension', 'extensiones', 'sip'],
  internet: ['internet', 'fibra', 'router', 'conexion', 'wifi', 'ont'],
  wifi: ['wifi', 'red', 'internet', 'router'],
  movil: ['movil', 'moviles', 'sim', 'esim', 'mobile'],
  fijo: ['fijo', 'fija', 'ddi', 'telefono', 'linea'],
  telefono: ['telefono', 'linea', 'llamadas', 'centralita', 'movil', 'fijo'],
  llamadas: ['llamadas', 'telefono', 'centralita', 'linea'],
  correo: ['correo', 'email', 'mail', 'dominio', 'buzon'],
  web: ['web', 'dominio', 'hosting', 'pagina'],
  impresora: ['impresora', 'imprimir', 'hardware'],
  ordenador: ['ordenador', 'portatil', 'pc', 'equipo'],
};

const STOPWORDS = new Set(
  'que los las del por con para una uno unos unas sus mis tus esta este esto pero como cuando desde hace muy mas nada todo tengo tiene funciona funcionan va no hay me se le lo al el la de en es y o un mi su ya'.split(
    ' ',
  ),
);

export const searchTerms = (text: string): string[] => {
  const base = normalize(text)
    .replace(/[^a-z0-9ñ\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !STOPWORDS.has(w));
  const expanded = new Set<string>();
  for (const word of base) {
    expanded.add(word);
    // «impresoras» → «impresora», «llamadas» se queda.
    if (word.length > 5 && word.endsWith('s')) expanded.add(word.slice(0, -1));
    for (const [key, list] of Object.entries(SYNONYMS)) {
      if (word === key || list.includes(word)) list.forEach((w) => expanded.add(w));
    }
  }
  return Array.from(expanded).slice(0, 20);
};

const FIXED_MODALITY: Record<string, string> = {
  MEETIP: 'centralita meetip voip llamadas extensiones telefono',
  SIP_TRUNK_AIRE: 'troncal sip centralita llamadas',
};

// Lo que sugiere el propio nombre, porque la categoría del producto es ambigua
// (la fibra y la centralita son las dos «TELCO»).
const NAME_HINTS: [RegExp, string][] = [
  [/fibra|router|internet|adsl|ont\b|conexion/, 'internet fibra conexion router wifi navegar'],
  [/centralita|pbx|meetip|voip|telefono ip|extension/, 'centralita llamadas extensiones telefono'],
  [/movil|sim\b|esim/, 'movil linea movil sim llamadas'],
  [/impresora|zebra|etiquetas/, 'impresora imprimir'],
  [/firewall|utm|antivirus/, 'firewall seguridad internet'],
  [/correo|365|exchange|mail/, 'correo email buzon'],
];

// Dos niveles: lo que nombra el activo (pesa doble) y pistas genéricas.
const buildHaystack = (asset: Row, product?: Row) => {
  const strong = normalize(
    [
      asset.name,
      asset.alias,
      asset.description,
      asset.site,
      asset.supplierService,
      asset.domain,
      product?.name,
      FIXED_MODALITY[asset.fixedModality] ?? '',
      asset.pbxCode ? 'centralita' : '',
      asset.serialNumber,
      digits(asset.mobileNumber),
      digits(asset.ddis),
    ].join(' '),
  );
  const named = normalize(`${asset.name} ${asset.alias} ${product?.name}`);
  const weak = normalize(
    [
      ...NAME_HINTS.filter(([re]) => re.test(named)).map(([, words]) => words),
      asset.telcoType === 'MOBILE' ? 'movil linea movil sim' : '',
      asset.telcoType === 'FIXED' ? 'fijo linea fija' : '',
      product?.description,
      product?.supplier,
      CATEGORY_WORDS[product?.category] ?? '',
    ].join(' '),
  );
  return `${strong} | ${weak}`;
};

const termScore = (haystack: string, term: string) => {
  const [strong, weak = ''] = haystack.split(' | ');
  return strong.includes(term) ? 2 : weak.includes(term) ? 1 : 0;
};

// Activos en servicio de la empresa de quien llama, con su producto.
export const loadCompanyAssets = async (caller: Caller): Promise<CompanyAsset[]> => {
  if (!caller.companyId) return [];
  const assets = (
    await listRecords<Row>('assets', {
      filter: `companyId[eq]:"${caller.companyId}"`,
      order_by: 'createdAt[DescNullsLast]',
      limit: 200,
    })
  ).filter((a) => a.cancelled !== true);

  const productIds = Array.from(
    new Set(assets.map((a) => relationId(a, 'product')).filter(Boolean)),
  ) as string[];
  const products = productIds.length
    ? await listRecords<Row>('catalogProducts', {
        filter: `id[in]:[${productIds.map((id) => `"${id}"`).join(',')}]`,
        limit: productIds.length,
      })
    : [];
  const productById = new Map(products.map((p) => [p.id, p]));
  const callerKey = phoneSearchKey(caller.phone);

  return assets.map((asset) => {
    const product = productById.get(relationId(asset, 'product') ?? '');
    const lines = `${digits(asset.mobileNumber)} ${digits(asset.ddis)}`;
    return {
      id: asset.id,
      asset,
      product,
      haystack: buildHaystack(asset, product),
      isCallerLine: !!callerKey && lines.includes(callerKey),
    };
  });
};

const tail = (value: unknown) => {
  const d = digits(value);
  return d.length >= 3 ? d.slice(-3) : '';
};

// Descripción corta y sin datos sensibles (ni IPs, ni MAC, ni SIM, ni notas).
export const assetLabel = ({ asset, product, isCallerLine }: CompanyAsset) => {
  const parts = [asset.alias || asset.name || 'Activo sin nombre'];
  if (product?.name && product.name !== asset.name) parts.push(`(${product.name})`);
  if (asset.site) parts.push(`· sede ${asset.site}`);
  if (asset.telcoType === 'MOBILE' && tail(asset.mobileNumber)) {
    parts.push(`· móvil acabado en ${tail(asset.mobileNumber)}`);
  }
  if (isCallerLine) parts.push('· es la línea desde la que contacta');
  return parts.join(' ');
};

export const assetSummary = (item: CompanyAsset) => ({
  id: item.id,
  descripcion: assetLabel(item),
  producto: item.product?.name ?? null,
  categoria: item.product?.category ?? null,
  sede: item.asset.site || null,
  tipoLinea: item.asset.telcoType ?? null,
  esLineaDelLlamante: item.isCallerLine,
});

export const rankAssets = (items: CompanyAsset[], description: string) => {
  const terms = searchTerms(description);
  const numbers = digits(description);
  return items
    .map((item) => {
      let score = terms.reduce((sum, t) => sum + termScore(item.haystack, t), 0);
      // Un número de serie o de teléfono dicho por la persona manda.
      if (numbers.length >= 6 && item.haystack.includes(numbers.slice(-9))) score += 10;
      const serial = normalize(item.asset.serialNumber);
      if (serial.length >= 5 && normalize(description).includes(serial)) score += 10;
      if (item.isCallerLine) score += 1;
      return { item, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score);
};

// El agente puede pasar el id o, si lo pierde, el nombre que se dijo.
export const resolveAsset = (items: CompanyAsset[], idOrName: unknown) => {
  const value = String(idOrName ?? '').trim();
  if (!value) return undefined;
  const byId = items.find((i) => i.id === value);
  if (byId) return byId;
  const wanted = normalize(value);
  return items.find(
    (i) => normalize(i.asset.name) === wanted || normalize(i.asset.alias) === wanted,
  );
};
