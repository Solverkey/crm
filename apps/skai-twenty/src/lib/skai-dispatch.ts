// Lanza por SKAI una Comunicación SKAI (registro skaiMessage) y deja el
// registro en «Enviada a SKAI» o en «Error». Lo usan la automatización de
// «Enviar» (avisos de tickets, panel) y las conversaciones nativas de Twenty.

import { isEmail, mobileE164, primaryE164, toE164 } from 'src/lib/phone';
import {
  describeSkaiError,
  duplicateWaitSeconds,
  idempotencyKeyFor,
  launchCampaign,
  skaiConfig,
  type SkaiChannel,
} from 'src/lib/skai';
import { getRecord, relationId, updateRecord } from 'src/lib/twenty';

type Row = Record<string, any>;

const MAX_DUPLICATE_WAIT_SECONDS = 125;
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export type DispatchResult =
  | { ok: true; launchId: string; destination: string; replayed?: boolean; person?: Row; companyId?: string }
  | { ok: false; error: string };

export const destinationFor = (channel: SkaiChannel, explicit: string | undefined, person?: Row) => {
  if (explicit) {
    if (channel === 'EMAIL') return isEmail(explicit) ? explicit.trim() : undefined;
    return toE164(explicit, undefined);
  }
  if (!person) return undefined;
  if (channel === 'EMAIL') {
    const email = person.emails?.primaryEmail;
    return isEmail(email) ? email.trim() : undefined;
  }
  // WhatsApp solo llega a un móvil: se busca entre todos los teléfonos del contacto.
  if (channel === 'WHATSAPP') return mobileE164(person.phones);
  return primaryE164(person.phones);
};

const fail = async (id: string, message: string): Promise<DispatchResult> => {
  await updateRecord('skaiMessages', id, { status: 'FAILED', errorMessage: message.slice(0, 1000) });
  return { ok: false, error: message };
};

export type DispatchOptions = {
  // Clave de la conexión de Twenty; si no, la variable SKAI_API_KEY de la app.
  apiKey?: string;
  // Clave de idempotencia propia (p. ej. la de Twenty al escribir en la conversación).
  idempotencyKey?: string;
};

export const dispatchSkaiMessage = async (message: Row, options: DispatchOptions = {}): Promise<DispatchResult> => {
  const base = skaiConfig();
  const config = { ...base, apiKey: options.apiKey || base.apiKey };
  const channel = (message.channel ?? 'WHATSAPP') as SkaiChannel;
  const campaignId = message.campaignId || config.campaigns[channel];

  if (!config.apiKey || !config.agentId) {
    return fail(message.id, 'La app no tiene configurados SKAI_API_KEY y SKAI_AGENT_ID.');
  }
  if (!campaignId) {
    return fail(message.id, `No hay campaña SKAI configurada para el canal ${channel} (SKAI_CAMPAIGN_${channel}).`);
  }

  const person = await getRecord<Row>('people', relationId(message, 'person'));
  const ticket = await getRecord<Row>('tickets', relationId(message, 'ticket'));
  const companyId =
    relationId(message, 'company') ?? relationId(ticket, 'company') ?? relationId(person, 'company');
  const company = await getRecord<Row>('companies', companyId);

  const destination = destinationFor(channel, message.destination || undefined, person);
  if (!destination) {
    return fail(
      message.id,
      channel === 'EMAIL'
        ? 'No hay un correo válido: indícalo en «Destino» o en el contacto.'
        : channel === 'WHATSAPP'
          ? 'El contacto no tiene móvil (un fijo no tiene WhatsApp): añádelo al contacto o escríbele por correo.'
          : 'No hay un teléfono válido: indícalo en «Destino» (+34…) o en el contacto.',
    );
  }

  const extra =
    message.variables && typeof message.variables === 'object' && !Array.isArray(message.variables)
      ? Object.fromEntries(
          Object.entries(message.variables as Record<string, unknown>).map(([k, v]) => [k, String(v ?? '')]),
        )
      : {};
  const variables: Record<string, string> = Object.fromEntries(
    Object.entries({
      nombre: person?.name?.firstName ?? '',
      apellidos: person?.name?.lastName ?? '',
      mensaje: message.body ?? '',
      asunto: message.name ?? '',
      empresa: company?.name ?? '',
      referencia: ticket?.reference ?? '',
      ticket: ticket?.name ?? '',
      ...extra,
    }).filter(([, value]) => value !== ''),
  );

  const request = { campaignId, destination, variables, reference: message.id };
  const key = options.idempotencyKey
    ? `twenty-chat-${options.idempotencyKey}`
    : idempotencyKeyFor(message.id, request);
  let response = await launchCampaign(config, request, key);
  // Dos mensajes seguidos al mismo destino: SKAI pide esperar unos segundos.
  // Se espera y se reintenta una vez con otra clave (con la misma daría el mismo rechazo).
  const wait = duplicateWaitSeconds(response);
  if (wait !== undefined && wait <= MAX_DUPLICATE_WAIT_SECONDS) {
    await sleep((wait + 3) * 1000);
    response = await launchCampaign(config, request, `${key}-r1`);
  }

  if (!response.ok) return fail(message.id, describeSkaiError(response));

  await updateRecord('skaiMessages', message.id, {
    status: 'DISPATCHED',
    launchId: response.body.id,
    skaiStatus: response.body.status,
    campaignId,
    destination,
    companyId: companyId ?? null,
    dispatchedAt: new Date().toISOString(),
    errorMessage: '',
  });
  return {
    ok: true,
    launchId: response.body.id,
    destination,
    replayed: response.body.replayed,
    person,
    companyId: companyId ?? undefined,
  };
};
