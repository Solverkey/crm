// Categoría del ticket a partir de lo que cuenta el cliente y del activo
// afectado. Las categorías son datos (se pueden renombrar o añadir), así que se
// comparan por nombre: cada familia de palabras se aplica a las categorías cuyo
// nombre encaja con su patrón. Además cuentan las palabras del propio nombre y
// de la descripción de la categoría.

type Category = { id: string; name?: string | null; description?: string | null };

export const normalizeText = (text: unknown) =>
  String(text ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

const HINTS: Array<{ category: RegExp; words: string[] }> = [
  {
    category: /conectividad|internet|redes?\b/,
    words: ['wifi', 'wi fi', 'fibra', 'router', 'internet', 'conexion', 'red', 'ont', 'switch', 'punto de acceso', 'navegar', 'cobertura wifi', 'cable de red'],
  },
  {
    category: /telefon|voz/,
    words: ['centralita', 'llamada', 'llamadas', 'telefono', 'telefonos', 'extension', 'extensiones', 'linea', 'movil', 'moviles', 'sim', 'ddi', 'buzon de voz', 'meetip', 'pbx', 'desvio', 'locucion', 'no da tono'],
  },
  {
    category: /correo|microsoft|365|office/,
    words: ['correo', 'email', 'e-mail', 'outlook', 'office', 'microsoft', 'teams', 'onedrive', 'buzon de correo', 'sharepoint'],
  },
  {
    category: /segur/,
    words: ['firewall', 'cortafuegos', 'vpn', 'forticlient', 'antivirus', 'virus', 'malware', 'phishing', 'copia de seguridad', 'backup', 'ciberseguridad', 'hackeo'],
  },
  {
    category: /tpv|hostel|punto de venta/,
    words: ['tpv', 'hiopos', 'comanda', 'comandas', 'caja', 'datafono', 'punto de venta', 'impresora de tickets', 'impresora de cocina'],
  },
  {
    category: /puesto|equipo|hardware|ordenador/,
    words: ['portatil', 'ordenador', 'pc', 'pantalla', 'monitor', 'teclado', 'raton', 'windows', 'impresora', 'actualizacion', 'no arranca', 'pantalla azul'],
  },
];

const STOP = new Set(['de', 'del', 'la', 'las', 'el', 'los', 'y', 'e', 'o', 'u', 'en', 'para', 'con', 'por', 'sin', 'otros', 'otras', 'varios']);

const escape = (word: string) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const count = (text: string, word: string) =>
  (text.match(new RegExp(`(^|[^a-z0-9])${escape(word)}(?=$|[^a-z0-9])`, 'g')) ?? []).length;

const categoryWords = (category: Category) => {
  const name = normalizeText(category.name);
  const words = new Set<string>();
  for (const hint of HINTS) if (hint.category.test(name)) hint.words.forEach((w) => words.add(w));
  for (const w of normalizeText(`${category.name ?? ''} ${category.description ?? ''}`).split(/[^a-z0-9]+/)) {
    if (w.length >= 4 && !STOP.has(w)) words.add(w);
  }
  return [...words];
};

// Devuelve la categoría que mejor encaja, o undefined si nada encaja.
// `asset` es el texto del activo afectado (nombre, producto): pesa el doble
// que lo que cuenta el cliente, porque es lo que ha confirmado.
export const guessCategory = <T extends Category>(
  categories: T[],
  input: { explicit?: string; text?: string; asset?: string },
): T | undefined => {
  const explicit = normalizeText(input.explicit).trim();
  if (explicit) {
    const exact = categories.find((c) => normalizeText(c.name).trim() === explicit);
    const partial = categories.filter(
      (c) => normalizeText(c.name).includes(explicit) || explicit.includes(normalizeText(c.name).trim()),
    );
    if (exact) return exact;
    if (partial.length === 1) return partial[0];
  }

  const text = normalizeText(input.text);
  const asset = normalizeText(input.asset);
  let best: { category: T; score: number } | undefined;
  for (const category of categories) {
    let score = 0;
    for (const word of categoryWords(category)) score += count(text, word) + 2 * count(asset, word);
    if (score > 0 && (!best || score > best.score)) best = { category, score };
  }
  return best?.category;
};
