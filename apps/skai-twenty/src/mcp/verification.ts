import {
  AuthPointClient,
  AuthPointError,
  isAuthPointConfigured,
  PASSWORD_BLOCKER,
  policyBlocker,
  type AuthPointPolicy,
  type PushStatus,
} from 'src/lib/authpoint';
import { createRecord, listRecords, updateRecord } from 'src/lib/twenty';
import { callerName, type Caller } from 'src/mcp/identity';
import type { ToolDefinition, ToolResult } from 'src/mcp/tools';

// Verificación de identidad con WatchGuard AuthPoint.
// - A quién: SOLO a quien llama, identificado por el teléfono que manda SKAI.
//   El usuario de AuthPoint sale del campo «Usuario AuthPoint» de su ficha,
//   nunca de lo que diga en la conversación. Sin ese campo, no se verifica.
// - Cada intento queda en «Verificaciones de identidad»: auditoría, límite de
//   intentos y seguimiento del push pendiente (la función MCP no guarda estado
//   y tiene un máximo de 30 s, así que el push se espera en dos tramos).

type Row = Record<string, any>;

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PUSH = 3;
const MAX_OTP = 5;
// Un push sin respuesta en este tiempo ya no se sigue: se puede mandar otro.
const PUSH_REUSE_MS = 2 * 60 * 1000;
// SKAI corta una tool de voz hacia los 10 s y le da al agente un error
// interno: cada tool espera poco y, si sigue pendiente, lo dice para que el
// agente vuelva a mirar con estado_verificacion.
const PUSH_WAIT_MS = 6_000;
const STATUS_WAIT_MS = 7_000;
const POLL_MS = 1_500;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const PUSH_TEXT: Record<PushStatus, string> = {
  APPROVED: 'IDENTIDAD VERIFICADA: ha aprobado la notificación de AuthPoint en su móvil.',
  PENDING:
    'Todavía no ha respondido a la notificación. Pídele que la apruebe en la app AuthPoint del móvil y llama a estado_verificacion; si sigue pendiente, vuelve a llamarla (hasta 3 veces). No envíes otra notificación.',
  DENIED: 'Ha RECHAZADO la notificación. La identidad NO está verificada.',
  EXPIRED:
    'La notificación ha caducado sin respuesta. La identidad NO está verificada. Si la persona lo pide, puedes enviar otra con verificar_identidad_push.',
  FAILED: 'La verificación ha fallado. La identidad NO está verificada.',
};

// Indicadores de la política (sin datos personales salvo el login), para diagnóstico en los logs.
const policyFlags = (p: AuthPointPolicy) => ({
  hasPolicy: p.hasPolicy,
  isAllowedToAuthenticate: p.isAllowedToAuthenticate,
  isBlocked: p.isBlocked,
  isInQuarantine: p.isInQuarantine,
  isInForgotToken: (p as Record<string, unknown>).isInForgotToken,
  isOverallocated: p.isOverallocated ?? p.isInOverallocated,
  username: p.username,
  methods: p.policyResponse,
});

const notAvailable = (text: string): ToolResult => ({
  text,
  data: { verified: false, status: 'NOT_AVAILABLE' },
  isError: false,
});

// Comprueba que se puede verificar a quien llama y devuelve su usuario.
const loginOf = (caller: Caller): { login?: string; error?: ToolResult } => {
  if (!isAuthPointConfigured()) {
    return { error: notAvailable('La verificación con AuthPoint no está configurada en el CRM. No puedes verificar la identidad por esta vía.') };
  }
  if (!caller.person) {
    return {
      error: notAvailable(
        'No identifico a esta persona por su teléfono, así que no puedo verificar su identidad con AuthPoint. Tiene que llamar o escribir desde el número que tiene registrado.',
      ),
    };
  }
  const login = String(caller.person.authpointLogin ?? '').trim();
  if (!login) {
    return {
      error: notAvailable(
        `${callerName(caller) || 'Este contacto'} no tiene usuario de AuthPoint en el CRM, así que no se puede verificar su identidad con AuthPoint.`,
      ),
    };
  }
  return { login };
};

const since = (ms: number) => new Date(Date.now() - ms).toISOString();

const recentVerifications = (personId: string, method: 'PUSH' | 'OTP', windowMs = WINDOW_MS) =>
  listRecords<Row>('identityVerifications', {
    filter: `and(personId[eq]:"${personId}",method[eq]:"${method}",createdAt[gte]:"${since(windowMs)}")`,
    order_by: 'createdAt[DescNullsLast]',
    limit: 20,
  });

const rateLimited = (count: number, max: number): ToolResult | undefined =>
  count >= max
    ? {
        text: `Ya ha habido ${count} intentos de verificación en los últimos 10 minutos. Por seguridad no se permiten más por ahora: pídele que lo intente más tarde o ofrécele que le llame un técnico.`,
        data: { verified: false, status: 'RATE_LIMITED' },
        isError: false,
      }
    : undefined;

const failureResult = (error: unknown): ToolResult => {
  if (error instanceof AuthPointError) {
    return {
      text: `${error.message} La identidad NO está verificada.`,
      data: { verified: false, status: error.isUserNotFound ? 'USER_NOT_FOUND' : 'AUTHPOINT_ERROR', code: error.code },
      isError: false,
    };
  }
  throw error;
};

const pushResult = (verification: Row, status: PushStatus, login: string): ToolResult => ({
  text: PUSH_TEXT[status],
  data: { verified: status === 'APPROVED', status, method: 'PUSH', login, verification: verification.id },
  isError: false,
});

const waitForPush = async (client: AuthPointClient, transactionId: string, waitMs: number) => {
  const deadline = Date.now() + waitMs;
  let result = await client.pushStatus(transactionId);
  while (result.status === 'PENDING' && Date.now() + POLL_MS < deadline) {
    await sleep(POLL_MS);
    result = await client.pushStatus(transactionId);
  }
  return result;
};

const saveOutcome = async (
  verification: Row,
  outcome: { status: PushStatus; code?: string; message?: string },
) => {
  if (outcome.status === 'PENDING') return verification;
  return updateRecord('identityVerifications', verification.id, {
    status: outcome.status,
    resolvedAt: new Date().toISOString(),
    detail: outcome.message ? `${outcome.message}${outcome.code ? ` (${outcome.code})` : ''}` : null,
  });
};

const verifyPush: ToolDefinition = {
  name: 'verificar_identidad_push',
  say: 'Le envío ahora una notificación a la app AuthPoint del móvil. Apruébela cuando le llegue, por favor.',
  description:
    'Verifica la identidad de quien llama con WatchGuard AuthPoint: envía una notificación push a la app AuthPoint de su móvil y espera unos segundos a que la apruebe. Solo funciona con contactos del CRM que tienen usuario de AuthPoint. La identidad está verificada SOLO si devuelve verified: true. Si sigue pendiente, usa estado_verificacion; no envíes otra notificación.',
  inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  run: async (_args, caller) => {
    const { login, error } = loginOf(caller);
    if (error || !login) return error!;
    const personId = caller.person!.id as string;
    const client = new AuthPointClient();

    try {
      const recent = await recentVerifications(personId, 'PUSH');
      const isFresh = (v: Row) => Date.now() - Date.parse(v.createdAt) < PUSH_REUSE_MS;
      // Si ya hay un push reciente sin responder, se sigue ese: no se manda otro.
      const pending = recent.find((v) => v.status === 'PENDING' && v.transactionId && isFresh(v));
      // Los que se quedaron sin respuesta hace rato se dan por caducados.
      await Promise.all(
        recent
          .filter((v) => v.status === 'PENDING' && v !== pending && !isFresh(v))
          .map((v) => saveOutcome(v, { status: 'EXPIRED', message: 'Sin respuesta.' })),
      );
      if (pending) {
        const outcome = await waitForPush(client, pending.transactionId, PUSH_WAIT_MS);
        await saveOutcome(pending, outcome);
        return pushResult(pending, outcome.status, login);
      }
      const limited = rateLimited(recent.length, MAX_PUSH);
      if (limited) return limited;

      const policy = await client.policy(login);
      // Si la política marca contraseña pero también push, se intenta el push
      // sin contraseña: según cómo esté montada en AuthPoint, lo acepta o no.
      const blocker = policyBlocker(policy, 'push', { ignorePassword: true });
      if (blocker) console.log('[authpoint] política no permite push', JSON.stringify({ login, ...policyFlags(policy) }));
      if (blocker) return notAvailable(`${blocker} La identidad NO está verificada.`);

      let transactionId: string;
      try {
        transactionId = await client.sendPush(login);
      } catch (e) {
        if (!(e instanceof AuthPointError) || !policy.policyResponse?.password) throw e;
        console.log('[authpoint] push rechazado con política con contraseña', JSON.stringify({ login, code: e.code, message: e.message }));
        return notAvailable(`${PASSWORD_BLOCKER} La identidad NO está verificada.`);
      }
      const verification = await createRecord<Row>('identityVerifications', {
        name: `Push · ${callerName(caller) || login}`.slice(0, 200),
        method: 'PUSH',
        status: 'PENDING',
        login,
        channel: caller.channel,
        transactionId,
        personId,
      });
      const outcome = await waitForPush(client, transactionId, PUSH_WAIT_MS);
      await saveOutcome(verification, outcome);
      return pushResult(verification, outcome.status, login);
    } catch (e) {
      return failureResult(e);
    }
  },
};

const pushStatus: ToolDefinition = {
  name: 'estado_verificacion',
  say: 'Compruebo si ha aprobado la notificación.',
  description:
    'Consulta otra vez la notificación de AuthPoint que quedó pendiente con verificar_identidad_push (la última de quien llama) y espera unos segundos más a que responda. No envía una notificación nueva.',
  inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  run: async (_args, caller) => {
    const { login, error } = loginOf(caller);
    if (error || !login) return error!;
    try {
      const [last] = await recentVerifications(caller.person!.id, 'PUSH');
      if (!last || !last.transactionId) {
        return notAvailable('No hay ninguna notificación de AuthPoint reciente para esta persona. Envía una con verificar_identidad_push.');
      }
      if (last.status !== 'PENDING') {
        return pushResult(last, last.status as PushStatus, login);
      }
      const outcome = await waitForPush(new AuthPointClient(), last.transactionId, STATUS_WAIT_MS);
      await saveOutcome(last, outcome);
      return pushResult(last, outcome.status, login);
    } catch (e) {
      return failureResult(e);
    }
  },
};

const verifyOtp: ToolDefinition = {
  name: 'verificar_identidad_otp',
  say: 'Compruebo el código.',
  description:
    'Verifica la identidad de quien llama con el código de 6 dígitos que muestra en ese momento su app WatchGuard AuthPoint (o su token físico). Úsala si no puede aprobar la notificación push. La identidad está verificada SOLO si devuelve verified: true. Nunca pidas contraseñas.',
  inputSchema: {
    type: 'object',
    properties: {
      codigo: {
        type: 'string',
        description: 'Código de 6 dígitos tal como lo dicta (se admiten espacios, p. ej. «123 456»).',
      },
    },
    required: ['codigo'],
    additionalProperties: false,
  },
  run: async (args, caller) => {
    const { login, error } = loginOf(caller);
    if (error || !login) return error!;
    const otp = String(args.codigo ?? '').replace(/[\s.-]/g, '');
    if (!/^\d{6}$/.test(otp)) {
      return {
        text: 'El código tiene que tener exactamente 6 dígitos. Pídeselo otra vez.',
        data: { verified: false, status: 'INVALID_FORMAT' },
        isError: false,
      };
    }
    const personId = caller.person!.id as string;
    const client = new AuthPointClient();
    try {
      const limited = rateLimited((await recentVerifications(personId, 'OTP')).length, MAX_OTP);
      if (limited) return limited;

      const policy = await client.policy(login);
      const blocker = policyBlocker(policy, 'otp');
      if (blocker) console.log('[authpoint] política no permite otp', JSON.stringify({ login, ...policyFlags(policy) }));
      if (blocker) return notAvailable(`${blocker} La identidad NO está verificada.`);

      const result = await client.checkOtp(login, otp);
      const verification = await createRecord<Row>('identityVerifications', {
        name: `OTP · ${callerName(caller) || login}`.slice(0, 200),
        method: 'OTP',
        status: result.ok ? 'APPROVED' : 'DENIED',
        login,
        channel: caller.channel,
        personId,
        resolvedAt: new Date().toISOString(),
        detail: result.ok ? null : `${result.message ?? 'Código incorrecto'}${result.code ? ` (${result.code})` : ''}`,
      });
      return {
        text: result.ok
          ? 'IDENTIDAD VERIFICADA: el código de AuthPoint es correcto.'
          : 'El código no es válido. La identidad NO está verificada. Puede pedirle el código que vea ahora (cambia cada 30 segundos).',
        data: { verified: result.ok, status: result.ok ? 'APPROVED' : 'DENIED', method: 'OTP', login, verification: verification?.id },
        isError: false,
      };
    } catch (e) {
      return failureResult(e);
    }
  },
};

export const VERIFICATION_TOOLS: ToolDefinition[] = [verifyPush, pushStatus, verifyOtp];

// Se puede (y por tanto se debe) verificar a quien llama: tiene usuario de
// AuthPoint en su ficha y la app tiene AuthPoint configurado.
export const canVerify = (caller: Caller) =>
  !!String(caller.person?.authpointLogin ?? '').trim() && isAuthPointConfigured();

// Línea para identificar_usuario: avisa al agente de que puede verificar.
export const verificationHint = (caller: Caller): string =>
  canVerify(caller)
    ? 'Tiene AuthPoint: ANTES de abrir un ticket (y de datos o gestiones sensibles) verifica su identidad con verificar_identidad_push.'
    : '';

// Una verificación aprobada sirve para abrir tickets durante este tiempo.
export const TICKET_VERIFICATION_MS = 30 * 60 * 1000;

// Última verificación aprobada de quien llama, si es reciente.
export const recentApproval = async (caller: Caller): Promise<Row | undefined> => {
  const personId = caller.person?.id;
  if (!personId) return undefined;
  const [approved] = await listRecords<Row>('identityVerifications', {
    filter: `and(personId[eq]:"${personId}",status[eq]:"APPROVED",createdAt[gte]:"${since(TICKET_VERIFICATION_MS)}")`,
    order_by: 'createdAt[DescNullsLast]',
    limit: 1,
  });
  return approved;
};

const madridTime = (iso?: string) =>
  new Date(iso ?? Date.now()).toLocaleString('es-ES', {
    timeZone: 'Europe/Madrid',
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

// Motivo por el que su política no deja verificarle por ningún método, o undefined.
const policyBlocksAll = async (login: string): Promise<string | undefined> => {
  try {
    const policy = await new AuthPointClient().policy(login);
    const push = policyBlocker(policy, 'push');
    const otp = policyBlocker(policy, 'otp');
    return push && otp ? push : undefined;
  } catch {
    return undefined;
  }
};

// Para abrir un ticket: si se puede verificar a quien llama, tiene que haberse
// verificado hace poco. Devuelve si puede seguir y la nota para el ticket.
export const ticketIdentityCheck = async (
  caller: Caller,
): Promise<{ allowed: boolean; note: string }> => {
  if (!caller.person) return { allowed: true, note: '' };
  if (!canVerify(caller)) {
    return {
      allowed: true,
      note: 'Identidad no verificada con AuthPoint (el contacto no tiene usuario de AuthPoint); identificado por su teléfono.',
    };
  }
  const approved = await recentApproval(caller);
  if (!approved) {
    // Si su política de AuthPoint no deja verificarle por push ni por código
    // (pide contraseña, usuario bloqueado…), no hay forma de hacerlo desde el
    // asistente: se abre igual, anotando el motivo, en vez de dejarle sin
    // ticket. Si AuthPoint no responde, no se abre.
    const blocker = await policyBlocksAll(String(caller.person.authpointLogin).trim());
    if (blocker) {
      return { allowed: true, note: `Identidad NO verificada: AuthPoint no permite verificarle (${blocker}). Identificado por su teléfono.` };
    }
    return { allowed: false, note: '' };
  }
  const how = approved.method === 'OTP' ? 'código de la app' : 'notificación push';
  return {
    allowed: true,
    note: `Identidad verificada con WatchGuard AuthPoint (${how}) el ${madridTime(approved.resolvedAt ?? approved.createdAt)}.`,
  };
};
