// Utilidades de teléfono: Twenty guarda los teléfonos como
// { primaryPhoneNumber, primaryPhoneCallingCode, additionalPhones }, y SKAI
// trabaja en E.164 (+34612345678).

export type TwentyPhones = {
  primaryPhoneNumber?: string | null;
  primaryPhoneCallingCode?: string | null;
  primaryPhoneCountryCode?: string | null;
  additionalPhones?: Array<{ number?: string; callingCode?: string }> | null;
};

const digits = (value: string | null | undefined): string =>
  (value ?? '').replace(/\D/g, '');

export const toE164 = (
  number: string | null | undefined,
  callingCode: string | null | undefined,
  defaultCallingCode = process.env.DEFAULT_CALLING_CODE || '+34',
): string | undefined => {
  const raw = (number ?? '').trim();
  if (!raw) return undefined;
  if (raw.startsWith('+')) return `+${digits(raw)}`;
  if (raw.startsWith('00')) return `+${digits(raw).slice(2)}`;
  const code = digits(callingCode || defaultCallingCode);
  const local = digits(raw);
  if (!local) return undefined;
  return `+${code}${local}`;
};

export const primaryE164 = (phones: TwentyPhones | null | undefined) =>
  phones ? toE164(phones.primaryPhoneNumber, phones.primaryPhoneCallingCode) : undefined;

// Últimos 9 dígitos: lo que se busca en Twenty, que a veces guarda el número
// sin prefijo y otras con él.
export const phoneSearchKey = (e164: string | null | undefined): string | undefined => {
  const d = digits(e164);
  return d.length >= 6 ? d.slice(-9) : undefined;
};

export const isEmail = (value: string | null | undefined): boolean =>
  !!value && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

// Todos los teléfonos del contacto (principal y adicionales) en E.164.
export const allE164 = (phones: TwentyPhones | null | undefined): string[] => {
  if (!phones) return [];
  const list = [
    toE164(phones.primaryPhoneNumber, phones.primaryPhoneCallingCode),
    ...(phones.additionalPhones ?? []).map((p) => toE164(p?.number, p?.callingCode)),
  ];
  return [...new Set(list.filter((n): n is string => !!n))];
};

// En España los móviles empiezan por 6 o 7 y los fijos por 8 o 9: un fijo no
// tiene WhatsApp. Fuera de España no se sabe, y se da por bueno.
export const isMobileE164 = (e164: string): boolean => {
  const d = digits(e164);
  if (!d.startsWith('34')) return d.length >= 8;
  const national = d.slice(2);
  return national.length === 9 && /^[67]/.test(national);
};

// El primer móvil del contacto: el principal si lo es, si no uno adicional.
// En la importación de Zoho el principal suele ser el fijo y el móvil va aparte.
export const mobileE164 = (phones: TwentyPhones | null | undefined): string | undefined =>
  allE164(phones).find(isMobileE164);
