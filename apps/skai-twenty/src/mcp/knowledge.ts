import { listRecords, relationId } from 'src/lib/twenty';
import { normalize, searchTerms, type CompanyAsset } from 'src/mcp/assets';
import type { Caller } from 'src/mcp/identity';

type Row = Record<string, any>;

export const ARTICLE_TYPE_LABELS: Record<string, string> = {
  FAQ: 'PREGUNTA FRECUENTE',
  SOLUTION: 'SOLUCIÓN CONOCIDA',
  MANUAL: 'MANUAL',
  PROCEDURE: 'PROCEDIMIENTO',
  KNOWN_ISSUE: 'AVISO DE SERVICIO',
};

// Un artículo se puede contar a quien llama si es general o de su cuenta, y si
// es de un activo concreto, ese activo es de su empresa.
export const canRead = (article: Row, caller: Caller, assets: CompanyAsset[]) => {
  if (article.status !== 'PUBLISHED' || article.visibility !== 'PUBLIC') return false;
  const companyId = relationId(article, 'company');
  if (companyId && companyId !== caller.companyId) return false;
  const assetId = relationId(article, 'asset');
  if (assetId && !assets.some((a) => a.id === assetId)) return false;
  return true;
};

// Afinidad del artículo con el activo del problema y con lo que tiene contratado.
export const affinity = (article: Row, assets: CompanyAsset[], focus?: CompanyAsset) => {
  const assetId = relationId(article, 'asset');
  const productId = relationId(article, 'product');
  if (focus && assetId === focus.id) return 4;
  if (focus && productId && productId === relationId(focus.asset, 'product')) return 3;
  if (relationId(article, 'company')) return 1;
  if (productId && assets.some((a) => relationId(a.asset, 'product') === productId)) return 1;
  return 0;
};

export const scoreText = (terms: string[], text: string) => {
  const haystack = normalize(text);
  return terms.filter((t) => haystack.includes(t)).length;
};

// De un manual largo, los párrafos que hablan de lo que se busca, en su orden.
export const excerpt = (content: string, terms: string[], max = 1500) => {
  const text = String(content ?? '').trim();
  if (text.length <= max) return text;
  const blocks = text.split(/\n\s*\n|\n(?=#+ |\d+[.)] )/).filter((b) => b.trim());
  const scored = blocks.map((block, index) => ({ block, index, score: scoreText(terms, block) }));
  const chosen: typeof scored = [];
  let size = 0;
  for (const item of [...scored].sort((a, b) => b.score - a.score || a.index - b.index)) {
    if (item.score === 0 && chosen.length > 0) break;
    if (size + item.block.length > max && chosen.length > 0) continue;
    chosen.push(item);
    size += item.block.length;
    if (size >= max) break;
  }
  const result = chosen
    .sort((a, b) => a.index - b.index)
    .map((c) => c.block.trim())
    .join('\n…\n');
  return result.slice(0, max) + (result.length > max || chosen.length < blocks.length ? '\n[…]' : '');
};

export const findArticles = async (
  caller: Caller,
  assets: CompanyAsset[],
  query: string,
  focus?: CompanyAsset,
) => {
  const terms = searchTerms(query);
  const scope = caller.companyId
    ? `or(companyId[is]:NULL,companyId[eq]:"${caller.companyId}")`
    : 'companyId[is]:NULL';
  const base = `status[eq]:"PUBLISHED",visibility[eq]:"PUBLIC",articleType[neq]:"KNOWN_ISSUE",${scope}`;
  const anyTerm = terms.length
    ? `or(${terms.flatMap((t) => ['name', 'content', 'keywords'].map((f) => `${f}[ilike]:"%${t}%"`)).join(',')})`
    : undefined;

  const requests: Promise<Row[]>[] = [];
  if (anyTerm) requests.push(listRecords<Row>('kbArticles', { filter: `and(${base},${anyTerm})`, limit: 30 }));
  // Con un activo identificado, su documentación y la de su producto entran
  // aunque no repitan las palabras exactas.
  const productId = focus ? relationId(focus.asset, 'product') : undefined;
  if (focus) {
    const own = productId
      ? `or(assetId[eq]:"${focus.id}",productId[eq]:"${productId}")`
      : `assetId[eq]:"${focus.id}"`;
    requests.push(listRecords<Row>('kbArticles', { filter: `and(${base},${own})`, limit: 15 }));
  }
  const byId = new Map<string, Row>();
  for (const list of await Promise.all(requests)) list.forEach((a) => byId.set(a.id, a));

  return Array.from(byId.values())
    .filter((a) => canRead(a, caller, assets))
    .map((article) => ({
      article,
      score:
        scoreText(terms, `${article.name} ${article.keywords}`) * 2 +
        scoreText(terms, article.content) +
        affinity(article, assets, focus) * 2,
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score);
};

// Avisos de servicio publicados que afectan a quien llama: generales, de su
// cuenta, o de un producto o activo que tiene contratado.
export const knownIssuesFor = async (caller: Caller, assets: CompanyAsset[]) => {
  const issues = await listRecords<Row>('kbArticles', {
    filter: 'and(status[eq]:"PUBLISHED",visibility[eq]:"PUBLIC",articleType[eq]:"KNOWN_ISSUE")',
    order_by: 'updatedAt[DescNullsLast]',
    limit: 30,
  });
  const productIds = new Set(assets.map((a) => relationId(a.asset, 'product')).filter(Boolean));
  return issues.filter((issue) => {
    if (!canRead(issue, caller, assets)) return false;
    const companyId = relationId(issue, 'company');
    const productId = relationId(issue, 'product');
    const assetId = relationId(issue, 'asset');
    if (companyId || assetId) return true; // canRead ya ha comprobado que son suyos
    if (productId) return productIds.has(productId);
    return true;
  });
};
