import { phoneSearchKey, toE164 } from 'src/lib/phone';
import { listRecords, relationId } from 'src/lib/twenty';

type Row = Record<string, any>;

export type Caller = {
  phone?: string;
  channel: 'PHONE' | 'WHATSAPP' | 'WEB' | 'SKAI';
  skaiContactId?: string;
  person?: Row;
  companyId?: string;
  companyName?: string;
};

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

// La identidad sale SOLO del teléfono que SKAI ha visto llamar o escribir
// (X-Caller-Phone): no se puede suplantar diciendo otro nombre o correo.
export const resolveCaller = async (headers: SkaiHeaders): Promise<Caller> => {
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
    limit: 5,
    depth: 1,
  });
  // Si el número está en varias fichas, se prefiere la que tiene cuenta.
  const person = people.find((p) => relationId(p, 'company')) ?? people[0];
  if (person) {
    caller.person = person;
    caller.companyId = relationId(person, 'company');
    caller.companyName = person.company?.name;
  }
  return caller;
};

export const callerName = (caller: Caller) =>
  [caller.person?.name?.firstName, caller.person?.name?.lastName].filter(Boolean).join(' ');
