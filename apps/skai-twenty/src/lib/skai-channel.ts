// Conversaciones nativas de Twenty (estilo WhatsApp y estilo correo) que salen
// por SKAI. Twenty pinta los hilos en las fichas de Contacto, Cuenta y
// Oportunidad; aquí se decide en qué hilo va cada mensaje y se meten en él los
// envíos que no se escribieron en la conversación (avisos de tickets, panel) y
// lo que SKAI cuenta después (no entregado, resultado de la conversación).
//
// La API de SKAI todavía no da los mensajes de la conversación ni las
// respuestas del cliente: cuando los dé, entrarán por aquí con ingestMessages.

import { STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';
import {
  createMessageChannel,
  getConnection,
  ingestMessages,
  listMessageChannels,
  type AppMessageChannel,
} from 'twenty-sdk/logic-function';

import { SKAI_CONN, SKAI_MSGP } from 'src/constants/ids';
import { phoneSearchKey } from 'src/lib/phone';
import type { SkaiChannel } from 'src/lib/skai';
import { dispatchSkaiMessage } from 'src/lib/skai-dispatch';
import { createRecord, filterText, getRecord, listRecords, relationId, updateRecord } from 'src/lib/twenty';

type Row = Record<string, any>;

export type ChatKind = Extract<SkaiChannel, 'WHATSAPP' | 'EMAIL'>;

export const PROVIDER = {
  WHATSAPP: { name: 'skai-whatsapp', connection: SKAI_CONN.WHATSAPP, messaging: SKAI_MSGP.WHATSAPP },
  EMAIL: { name: 'skai-correo', connection: SKAI_CONN.EMAIL, messaging: SKAI_MSGP.EMAIL },
} as const;

// Identidad del canal en Twenty: si el remitente de un mensaje es este, el
// mensaje es saliente. No es un teléfono ni un correo de nadie.
export const CHANNEL_HANDLE: Record<ChatKind, string> = {
  WHATSAPP: 'skai-whatsapp',
  EMAIL: 'skai-correo',
};
export const CHANNEL_NAME: Record<ChatKind, string> = {
  WHATSAPP: 'WhatsApp (SKAI)',
  EMAIL: 'Correo (SKAI)',
};
export const ASSISTANT = { handle: 'skai-asistente', displayName: 'Asistente SKAI' };

export const kindFromProviderName = (name: string | null | undefined): ChatKind | undefined =>
  name === PROVIDER.WHATSAPP.name ? 'WHATSAPP' : name === PROVIDER.EMAIL.name ? 'EMAIL' : undefined;

// Hilos: en WhatsApp uno por número (como en el móvil); en correo uno por
// ticket, o uno por conversación iniciada desde la ficha.
export const threadFor = (
  kind: ChatKind,
  { destination, ticketId, messageId }: { destination: string; ticketId?: string; messageId: string },
) => {
  if (kind === 'WHATSAPP') return `wa:${destination}`;
  return ticketId ? `mail:ticket:${ticketId}` : `mail:${messageId}`;
};

export const destinationFromThread = (threadExternalId: string | null | undefined) => {
  const match = /^wa:(\+\d{6,})$/.exec(threadExternalId ?? '');
  return match?.[1];
};
export const ticketFromThread = (threadExternalId: string | null | undefined) =>
  /^mail:ticket:([0-9a-f-]{36})$/.exec(threadExternalId ?? '')?.[1];

export const findChannel = async (kind: ChatKind): Promise<AppMessageChannel | undefined> => {
  const channels = await listMessageChannels();
  return channels.find((c) => c.messagingProviderUniversalIdentifier === PROVIDER[kind].messaging);
};

const personName = (person?: Row) =>
  [person?.name?.firstName, person?.name?.lastName].filter(Boolean).join(' ').trim() || undefined;

// Mete en la conversación del contacto una comunicación que salió por SKAI sin
// escribirse en ella (aviso de ticket, panel SKAI). Nunca lanza.
export const mirrorOutgoing = async (
  message: Row,
  { destination, person }: { destination: string; person?: Row },
): Promise<string | undefined> => {
  const kind = message.channel as ChatKind;
  if (kind !== 'WHATSAPP' && kind !== 'EMAIL') return undefined;
  try {
    const channel = await findChannel(kind);
    if (!channel) return undefined;
    const threadExternalId = threadFor(kind, {
      destination,
      ticketId: relationId(message, 'ticket'),
      messageId: message.id,
    });
    await ingestMessages({
      messageChannelId: channel.id,
      messages: [
        {
          externalId: message.id,
          threadExternalId,
          subject: kind === 'EMAIL' ? message.name || 'Mensaje de Solverkey' : undefined,
          text: String(message.body ?? '').trim() || '(sin texto)',
          receivedAt: new Date(message.dispatchedAt || message.createdAt || Date.now()),
          participants: [
            { role: 'FROM', handle: channel.handle, displayName: CHANNEL_NAME[kind] },
            {
              role: 'TO',
              handle: destination,
              displayName: personName(person),
              personId: person?.id ?? relationId(message, 'person'),
            },
          ],
        },
      ],
    });
    await updateRecord('skaiMessages', message.id, { threadExternalId });
    return threadExternalId;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.warn('No se ha podido llevar la comunicación a la conversación', error);
    return undefined;
  }
};

// Lo que SKAI cuenta de un envío (no entregado, resultado), como mensaje del
// asistente en el mismo hilo. Idempotente: el mismo aviso no se repite. Nunca lanza.
export const postNotice = async (message: Row, kind: 'failed' | 'outcome', text: string) => {
  const chat = message.channel as ChatKind;
  if ((chat !== 'WHATSAPP' && chat !== 'EMAIL') || !message.threadExternalId) return false;
  try {
    const channel = await findChannel(chat);
    if (!channel) return false;
    await ingestMessages({
      messageChannelId: channel.id,
      messages: [
        {
          externalId: `${message.id}:${kind}`,
          threadExternalId: message.threadExternalId,
          subject: chat === 'EMAIL' ? message.name || 'Mensaje de Solverkey' : undefined,
          text,
          receivedAt: new Date(message.lastSyncAt || Date.now()),
          participants: [
            { role: 'FROM', handle: ASSISTANT.handle, displayName: ASSISTANT.displayName },
            {
              role: 'TO',
              handle: message.destination || channel.handle,
              personId: relationId(message, 'person') ?? undefined,
            },
          ],
        },
      ],
    });
    return true;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.warn('No se ha podido añadir el aviso a la conversación', error);
    return false;
  }
};

// ---------------------------------------------------------------------------
// Escribir desde la conversación de Twenty («Nuevo mensaje» o respuesta en el
// hilo): se crea la Comunicación SKAI y se lanza en el acto. Si SKAI la
// rechaza se lanza un error, Twenty no da el mensaje por enviado y enseña el
// motivo.

const apiKeyOf = async (connectedAccountId: string): Promise<string | undefined> => {
  try {
    const connection = await getConnection(connectedAccountId);
    return connection.accessToken || undefined;
  } catch {
    return undefined;
  }
};

export const findPersonByHandle = async (kind: ChatKind, handle: string | null | undefined) => {
  if (!handle) return undefined;
  if (kind === 'EMAIL') {
    const people = await listRecords<Row>('people', {
      filter: `emails.primaryEmail[ilike]:"${filterText(handle.trim())}"`,
      limit: 1,
    });
    return people[0];
  }
  const key = phoneSearchKey(handle);
  if (!key) return undefined;
  const people = await listRecords<Row>('people', {
    filter: `or(phones.primaryPhoneNumber[like]:"%${key}",phones.additionalPhones[like]:"%${key}%")`,
    limit: 1,
  });
  return people[0];
};

export type ChannelSend = {
  kind: ChatKind;
  connectedAccountId: string;
  idempotencyKey: string;
  text: string;
  subject?: string;
  destination?: string;
  person?: Row;
  ticketId?: string;
  threadExternalId?: string;
};

export const sendFromChannel = async (input: ChannelSend) => {
  const text = input.text.trim();
  if (!text) throw new Error('El mensaje está vacío.');
  const ticket = input.ticketId ? await getRecord<Row>('tickets', input.ticketId) : undefined;
  const who = personName(input.person);
  const subject =
    input.subject?.trim() ||
    (ticket?.reference ? `${ticket.reference} · ${ticket.name ?? ''}`.trim() : undefined) ||
    (input.kind === 'EMAIL' ? 'Mensaje de Solverkey' : `WhatsApp${who ? ` a ${who}` : ''}`);

  const message = await createRecord<Row>('skaiMessages', {
    name: subject.slice(0, 200),
    channel: input.kind,
    destination: input.destination ?? '',
    body: text,
    status: 'DRAFT',
    purpose: 'MANUAL',
    fromChannel: true,
    personId: input.person?.id ?? null,
    ticketId: input.ticketId ?? null,
    companyId: relationId(input.person, 'company') ?? relationId(ticket, 'company') ?? null,
  });

  const result = await dispatchSkaiMessage(message, {
    apiKey: await apiKeyOf(input.connectedAccountId),
    idempotencyKey: input.idempotencyKey,
  });
  if (!result.ok) throw new Error(`SKAI no ha enviado el mensaje: ${result.error}`);

  const threadExternalId =
    input.threadExternalId ??
    threadFor(input.kind, { destination: result.destination, ticketId: input.ticketId, messageId: message.id });
  await updateRecord('skaiMessages', message.id, { threadExternalId });
  return { messageId: message.id, destination: result.destination, threadExternalId };
};

// Canal de una conexión (uno por conexión). Visible para todo el equipo, como
// una bandeja compartida de soporte. Casa los contactos por teléfono
// (WhatsApp) o por correo.
export const ensureChannel = async (connectedAccountId: string, connectionProviderName: string) => {
  const kind = kindFromProviderName(connectionProviderName);
  if (!kind) return { skipped: connectionProviderName };
  const existing = await listMessageChannels({ connectedAccountId });
  if (existing.length > 0) return { channelId: existing[0].id, reused: true };
  const PERSON = STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person;
  const channel = await createMessageChannel({
    connectedAccountId,
    handle: CHANNEL_HANDLE[kind],
    displayName: CHANNEL_NAME[kind],
    visibility: 'SHARE_EVERYTHING',
    messagingProvider: { universalIdentifier: PROVIDER[kind].messaging },
    participantHandleFieldUniversalIdentifier:
      kind === 'WHATSAPP' ? PERSON.fields.phones.universalIdentifier : PERSON.fields.emails.universalIdentifier,
  });
  return { channelId: channel.id };
};

// Lleva a las conversaciones las comunicaciones de WhatsApp/correo enviadas
// antes de conectar los canales (avisos de tickets, panel antiguo). Solo copia
// lo que ya se envió: no manda nada. Idempotente.
export const backfillConversations = async () => {
  const rows = await listRecords('skaiMessages', {
    filter: 'channel[in]:["WHATSAPP","EMAIL"]',
    order_by: 'createdAt[AscNullsLast]',
    limit: 200,
  });
  let mirrored = 0;
  let notices = 0;
  const skipped: string[] = [];
  for (const message of rows) {
    if (message.threadExternalId) continue;
    if (!['DISPATCHED', 'DELIVERED', 'COMPLETED', 'FAILED'].includes(message.status) || !message.destination) {
      skipped.push(message.id);
      continue;
    }
    const thread = await mirrorOutgoing(message, { destination: message.destination });
    if (!thread) {
      skipped.push(message.id);
      continue;
    }
    mirrored++;
    if (message.status === 'FAILED') {
      const ok = await postNotice(
        { ...message, threadExternalId: thread },
        'failed',
        `⚠️ No se ha entregado: ${message.errorMessage || 'SKAI no ha podido enviarlo'}`,
      );
      if (ok) notices++;
    }
  }
  return { mirrored, notices, skipped: skipped.length };
};
