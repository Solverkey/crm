import { phoneSearchKey, toE164 } from 'src/lib/phone';
import { listRecords, relationId } from 'src/lib/twenty';
import { normalize } from 'src/mcp/assets';

type Row = Record<string, any>;

export type Caller = {
  phone?: string;
  channel: 'PHONE' | 'WHATSAPP' | 'WEB' | 'SKAI';
  skaiContactId?: string;
  person?: Row;
  companyId?: string;
  companyName?: string;
  // El número está en contactos de varias empresas y no se sabe por cuál llama.
  companyOptions?: CompanyOption[];
};

const IGNORED = new Set(['las', 'los', 'del', 'demo', 'empresa', 'desde', 'llamo', 'soy', 'para', 'sociedad']);
const words = (text: string) =>
  normalize(text)
    .replace(/[^a-z0-9ñ\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !IGNORED.has(w));

export type CompanyOption = { companyId: string; companyName: string; personId: string };

// Cabeceras que el hub de SKAI manda al spoke (MCP del cliente).
export type SkaiHeaders = {
  'x-caller-phone'?: string;
  'x-channel'?: string;
  'x-contact-id'?: string;
};

const CHANNEL: Record<string, Caller['channel']> = {
  voice: 'PHONE',
  whatsapp: 'WHATSAPP',
  web: 'WEB',
};

// Elige la ficha de quien llama entre las que tienen su número.
// - Si todas son de la misma empresa (o ninguna tiene empresa), la primera.
// - Si son de varias empresas, `empresa` (id o nombre, lo que diga el cliente)
//   decide; sin ella, no se elige ninguna y se devuelven las opciones para que
//   el agente pregunte. Nunca se mezclan datos de dos empresas.
export const pickIdentity = (
  people: Row[],
  empresa?: unknown,
): { person?: Row; options?: CompanyOption[] } => {
  if (!people.length) return {};
  const options: CompanyOption[] = [];
  for (const p of people) {
    const companyId = relationId(p, 'company');
    if (companyId && !options.some((o) => o.companyId === companyId)) {
      options.push({ companyId, companyName: p.company?.name ?? '', personId: p.id });
    }
  }
  if (options.length === 0) return { person: people[0] };
  const byOption = (o: CompanyOption) => people.find((p) => p.id === o.personId);
  if (options.length === 1) return { person: byOption(options[0]) };

  const hint = typeof empresa === 'string' ? empresa.trim() : '';
  if (hint) {
    const exact = options.filter((o) => o.companyId === hint || normalize(o.companyName) === normalize(hint));
    if (exact.length === 1) return { person: byOption(exact[0]) };
    // Por palabras: gana la empresa que contiene más palabras de lo que dijo.
    const said = words(hint);
    const scored = options
      .map((o) => {
        const name = words(o.companyName);
        return { o, score: said.filter((w) => name.some((n) => n.startsWith(w) || w.startsWith(n))).length };
      })
      .sort((a, b) => b.score - a.score);
    if (scored[0].score > 0 && scored[0].score > (scored[1]?.score ?? 0)) {
      return { person: byOption(scored[0].o) };
    }
  }
  return { options };
};

// La identidad sale SOLO del teléfono que SKAI ha visto llamar o escribir
// (X-Caller-Phone): no se puede suplantar diciendo otro nombre o correo.
// `empresa` solo sirve para elegir entre las fichas que YA tienen ese número.
export const resolveCaller = async (headers: SkaiHeaders, empresa?: unknown): Promise<Caller> => {
  const phone = toE164(headers['x-caller-phone'], undefined) ?? undefined;
  const caller: Caller = {
    phone,
    channel: CHANNEL[(headers['x-channel'] ?? '').toLowerCase()] ?? 'SKAI',
    skaiContactId: headers['x-contact-id'] || undefined,
  };

  const key = phoneSearchKey(phone);
  if (!key) return caller;

  const people = await listRecords<Row>('people', {
    filter: `or(phones.primaryPhoneNumber[like]:"%${key}",phones.additionalPhones[like]:"%${key}%")`,
    limit: 20,
    depth: 1,
  });
  const { person, options } = pickIdentity(people, empresa);
  if (options) caller.companyOptions = options;
  if (person) {
    caller.person = person;
    caller.companyId = relationId(person, 'company');
    caller.companyName = person.company?.name;
  }
  return caller;
};

export const callerName = (caller: Caller) =>
  [caller.person?.name?.firstName, caller.person?.name?.lastName].filter(Boolean).join(' ');
