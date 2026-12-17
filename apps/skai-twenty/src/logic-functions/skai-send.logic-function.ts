import { defineLogicFunction } from 'twenty-sdk/define';
import type { DatabaseEventPayload, ObjectRecordUpdateEvent } from 'twenty-sdk/logic-function';

import { FN, OBJ } from 'src/constants/ids';
import { isEmail, mobileE164, primaryE164, toE164 } from 'src/lib/phone';
import {
  describeSkaiError,
  duplicateWaitSeconds,
  idempotencyKeyFor,
  launchCampaign,
  skaiConfig,
  type SkaiChannel,
} from 'src/lib/skai';
import { errorMessage, getRecord, relationId, updateRecord } from 'src/lib/twenty';

type Row = Record<string, any>;

const MAX_DUPLICATE_WAIT_SECONDS = 125;
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const fail = (id: string, message: string) =>
  updateRecord('skaiMessages', id, { status: 'FAILED', errorMessage: message.slice(0, 1000) });

const destinationFor = (channel: SkaiChannel, explicit: string | undefined, person?: Row) => {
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

// Lanza por SKAI una comunicación en estado «Enviar».
const handler = async (event: DatabaseEventPayload<ObjectRecordUpdateEvent<Row>>) => {
  if (!/\.(created|updated)$/.test(event.name)) return { skipped: event.name };
  const message = event.properties.after;
  if (message.status !== 'SEND') return { skipped: 'no está en Enviar' };

  try {
    const config = skaiConfig();
    const channel = (message.channel ?? 'WHATSAPP') as SkaiChannel;
    const campaignId = message.campaignId || config.campaigns[channel];

    if (!config.apiKey || !config.agentId) {
      await fail(message.id, 'La app no tiene configurados SKAI_API_KEY y SKAI_AGENT_ID.');
      return { failed: 'config' };
    }
    if (!campaignId) {
      await fail(message.id, `No hay campaña SKAI configurada para el canal ${channel} (SKAI_CAMPAIGN_${channel}).`);
      return { failed: 'campaign' };
    }

    const person = await getRecord<Row>('people', relationId(message, 'person'));
    const ticket = await getRecord<Row>('tickets', relationId(message, 'ticket'));
    const companyId =
      relationId(message, 'company') ??
      relationId(ticket, 'company') ??
      relationId(person, 'company');
    const company = await getRecord<Row>('companies', companyId);

    const destination = destinationFor(channel, message.destination || undefined, person);
    if (!destination) {
      await fail(
        message.id,
        channel === 'EMAIL'
          ? 'No hay un correo válido: indícalo en «Destino» o en el contacto.'
          : channel === 'WHATSAPP'
            ? 'El contacto no tiene móvil (un fijo no tiene WhatsApp): indícalo en «Destino» (+34…), añádelo al contacto o envíalo por correo.'
            : 'No hay un teléfono válido: indícalo en «Destino» (+34…) o en el contacto.',
      );
      return { failed: 'destination' };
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
    const key = idempotencyKeyFor(message.id, request);
    let response = await launchCampaign(config, request, key);
    // Dos avisos seguidos al mismo número (p. ej. alta y primera respuesta del técnico):
    // SKAI pide esperar unos segundos. Se espera y se reintenta una vez con otra clave,
    // porque con la misma SKAI devolvería el mismo rechazo.
    const wait = duplicateWaitSeconds(response);
    if (wait !== undefined && wait <= MAX_DUPLICATE_WAIT_SECONDS) {
      await sleep((wait + 3) * 1000);
      response = await launchCampaign(config, request, `${key}-r1`);
    }

    if (!response.ok) {
      await fail(message.id, describeSkaiError(response));
      return { failed: response.status };
    }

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
    return { launchId: response.body.id, replayed: response.body.replayed };
  } catch (error) {
    await fail(message.id, `Error inesperado: ${errorMessage(error)}`);
    throw error;
  }
};

export default defineLogicFunction({
  universalIdentifier: FN.SKAI_SEND,
  name: 'skai-send',
  description: 'Lanza por una campaña a demanda de SKAI las comunicaciones que pasan a «Enviar».',
  timeoutSeconds: 150,
  handler,
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: OBJ.SKAI_MESSAGE,
    action: '*',
    condition: "status == 'SEND'",
  },
});
