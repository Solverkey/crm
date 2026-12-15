// Enlaces de la propuesta de un presupuesto, servida por el servicio
// «presupuesto-pdf» de Railway. El servicio solo enseña el presupuesto si el
// parámetro t coincide con el campo pdfToken del presupuesto.

export const PROPOSAL_BASE_URL = 'https://presupuesto-pdf-production.up.railway.app';
export const PROPOSAL_LINK_LABEL = 'Abrir propuesta';

export const proposalUrl = (quoteId: string, token: string) =>
  `${PROPOSAL_BASE_URL}/p/${encodeURIComponent(quoteId)}?t=${encodeURIComponent(token)}`;

export const proposalPdfUrl = (quoteId: string, token: string) =>
  `${PROPOSAL_BASE_URL}/p/${encodeURIComponent(quoteId)}.pdf?t=${encodeURIComponent(token)}`;

export const isValidToken = (token: unknown): token is string =>
  typeof token === 'string' && /^[0-9a-f]{32}$/.test(token);

// 128 bits aleatorios en hexadecimal (32 caracteres), como los que ya usa el servicio.
export const newProposalToken = (random: (bytes: Uint8Array<ArrayBuffer>) => Uint8Array) =>
  Array.from(random(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');
