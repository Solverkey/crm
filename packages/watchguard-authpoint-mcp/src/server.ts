import type { IncomingMessage } from 'node:http';
import { timingSafeEqual } from 'node:crypto';

import { FastMCP } from 'fastmcp';
import { z } from 'zod';

import {
  AuthPointClient,
  AuthPointError,
  type AuthPointPolicy,
  type PushStatus,
} from './authpoint.js';
import type { Config } from './config.js';
import { Guard, GuardError, type CallerContext } from './guard.js';
import { log } from './log.js';

// Lo que SKAI nos manda en cabeceras en cada sesión (ver "Spoke (integración MCP)").
export type SessionAuth = {
  callerPhone?: string;
  channel?: string;
};

const SAY_KEY = 'es.solverkey.skai/say';

const headerValue = (
  request: IncomingMessage,
  name: string,
): string | undefined => {
  const value = request.headers[name];
  const first = Array.isArray(value) ? value[0] : value;

  return first?.trim() || undefined;
};

const safeEqual = (a: string, b: string): boolean => {
  const left = Buffer.from(a);
  const right = Buffer.from(b);

  return left.length === right.length && timingSafeEqual(left, right);
};

const json = (value: Record<string, unknown>): string =>
  JSON.stringify(value, null, 2);

const sleep = (ms: number, signal?: AbortSignal): Promise<void> =>
  new Promise((resolve) => {
    if (signal?.aborted) {
      resolve();

      return;
    }

    const timer = setTimeout(resolve, ms);

    signal?.addEventListener(
      'abort',
      () => {
        clearTimeout(timer);
        resolve();
      },
      { once: true },
    );
  });

// Respuesta para el modelo cuando algo impide verificar. Nunca lanza: así el
// asistente recibe un motivo claro que puede explicar a la persona.
const failure = (error: unknown): string => {
  if (error instanceof GuardError) {
    return json({ verificado: false, estado: error.reason, mensaje: error.message });
  }

  if (error instanceof AuthPointError) {
    return json({
      verificado: false,
      estado: error.isUserNotFound ? 'USER_NOT_FOUND' : 'AUTHPOINT_ERROR',
      codigo_authpoint: error.code,
      mensaje: error.isUserNotFound
        ? 'Ese usuario no existe en AuthPoint.'
        : error.message,
    });
  }

  log('error', 'unexpected_error', {
    error: error instanceof Error ? error.message : String(error),
  });

  return json({
    verificado: false,
    estado: 'ERROR',
    mensaje:
      'No se ha podido contactar con AuthPoint ahora mismo. Inténtalo de nuevo en unos minutos.',
  });
};

const PUSH_MESSAGES: Record<PushStatus, string> = {
  APPROVED: 'Identidad verificada: el usuario ha aprobado la notificación en AuthPoint.',
  PENDING:
    'La notificación sigue sin respuesta. Pide a la persona que la apruebe en la app AuthPoint y consulta de nuevo con authpoint_estado_push.',
  DENIED: 'El usuario ha RECHAZADO la notificación. La identidad NO está verificada.',
  EXPIRED:
    'La notificación ha caducado sin respuesta. La identidad NO está verificada; se puede enviar otra si la persona lo pide.',
  FAILED: 'La verificación ha fallado. La identidad NO está verificada.',
};

// Comprueba la política antes de lanzar push u OTP, para dar un motivo claro
// (bloqueado, cuarentena, método no permitido, requiere contraseña…).
const policyBlocker = (
  policy: AuthPointPolicy,
  method: 'push' | 'otp',
): string | undefined => {
  if (policy.isBlocked) {
    return 'El usuario está bloqueado en AuthPoint.';
  }

  if (policy.isInQuarantine) {
    return 'El usuario está en cuarentena en AuthPoint.';
  }

  if (policy.isOverallocated || policy.isInOverallocated) {
    return 'El usuario supera las licencias asignadas en AuthPoint.';
  }

  if (policy.hasPolicy === false || policy.isAllowedToAuthenticate === false) {
    return 'El usuario no tiene una política de AuthPoint que le permita autenticarse en este recurso.';
  }

  if (policy.policyResponse?.password) {
    return 'La política de este recurso exige contraseña además del segundo factor; el asistente no pide contraseñas. Hay que ajustar la política del recurso en AuthPoint.';
  }

  if (method === 'push' && policy.policyResponse?.push === false) {
    return 'La política de este usuario no permite notificaciones push. Prueba con un código OTP.';
  }

  if (method === 'otp' && policy.policyResponse?.otp === false) {
    return 'La política de este usuario no permite códigos OTP. Prueba con una notificación push.';
  }

  return undefined;
};

const loginParameter = z
  .string()
  .trim()
  .min(1)
  .max(254)
  .optional()
  .describe(
    'Usuario de AuthPoint (nombre de usuario o email). Si se omite, se usa el asociado al teléfono desde el que se contacta, si está configurado.',
  );

export const createServer = (
  config: Config,
  deps: { client?: AuthPointClient; guard?: Guard } = {},
): FastMCP<SessionAuth> => {
  const client = deps.client ?? new AuthPointClient(config.authpoint);
  const guard = deps.guard ?? new Guard(config.guard);
  const expectedToken = config.mcp.authToken;

  const server = new FastMCP<SessionAuth>({
    name: 'watchguard-authpoint',
    version: '1.0.0',
    instructions:
      'Verificación de identidad con WatchGuard AuthPoint (segundo factor). Usa authpoint_verificar_push para enviar una notificación a la app AuthPoint del usuario y esperar a que la apruebe, o authpoint_verificar_otp si la persona te dicta el código de 6 dígitos de la app. Considera verificada a una persona SOLO si la tool devuelve "verificado": true. Nunca pidas contraseñas.',
    health: { enabled: true, path: '/health', message: 'ok' },
    authenticate: expectedToken
      ? async (request) => {
          const header = headerValue(request, 'authorization') ?? '';
          const token = header.replace(/^Bearer\s+/i, '');

          if (!token || !safeEqual(token, expectedToken)) {
            throw new Response(null, {
              status: 401,
              statusText: 'Unauthorized',
            });
          }

          return {
            callerPhone: headerValue(request, 'x-caller-phone'),
            channel: headerValue(request, 'x-channel'),
          };
        }
      : undefined,
  });

  const callerOf = (session: SessionAuth | undefined): CallerContext => ({
    callerPhone: session?.callerPhone,
  });

  // Espera a que el push deje de estar pendiente o se agote el tiempo.
  const waitForPush = async (
    transactionId: string,
    waitSeconds: number,
    context: {
      signal: AbortSignal;
      reportProgress: (p: { progress: number; total?: number }) => Promise<void>;
    },
  ): Promise<{ status: PushStatus; detail?: string; message?: string }> => {
    const deadline = Date.now() + waitSeconds * 1000;
    let result = await client.getPushStatus(transactionId);

    while (
      result.status === 'PENDING' &&
      Date.now() < deadline &&
      !context.signal.aborted
    ) {
      const elapsed = waitSeconds - Math.max(0, (deadline - Date.now()) / 1000);

      await context
        .reportProgress({ progress: Math.round(elapsed), total: waitSeconds })
        .catch(() => undefined);
      await sleep(config.guard.pushPollIntervalMs, context.signal);
      result = await client.getPushStatus(transactionId);
    }

    return result;
  };

  const pushResult = (
    login: string,
    transactionId: string,
    result: { status: PushStatus; detail?: string; message?: string },
  ): string =>
    json({
      verificado: result.status === 'APPROVED',
      estado: result.status,
      usuario: login,
      ...(result.status === 'PENDING' ? { transaccion_id: transactionId } : {}),
      ...(result.detail ? { codigo_authpoint: result.detail } : {}),
      mensaje: PUSH_MESSAGES[result.status],
    });

  server.addTool({
    name: 'authpoint_consultar_usuario',
    description:
      'Consulta en WatchGuard AuthPoint si un usuario existe, si puede autenticarse y con qué métodos (push, OTP). No envía nada al usuario ni verifica su identidad.',
    annotations: {
      title: 'Consultar usuario en AuthPoint',
      readOnlyHint: true,
      openWorldHint: true,
    },
    parameters: z.object({ login: loginParameter }),
    execute: async ({ login }, { session }) => {
      try {
        const resolved = guard.resolveLogin(login, callerOf(session));
        const policy = await client.getPolicy(resolved);
        const blocker =
          policyBlocker(policy, 'push') && policyBlocker(policy, 'otp');

        log('info', 'policy_checked', { login: resolved });

        return json({
          existe: true,
          usuario: resolved,
          nombre_usuario: policy.username,
          email: policy.email,
          puede_autenticarse: blocker === undefined,
          metodos: {
            push: policy.policyResponse?.push === true,
            otp: policy.policyResponse?.otp === true,
            qr: policy.policyResponse?.qrCode === true,
          },
          requiere_password: policy.policyResponse?.password === true,
          bloqueado: policy.isBlocked === true,
          en_cuarentena: policy.isInQuarantine === true,
          ...(blocker ? { mensaje: blocker } : {}),
        });
      } catch (error) {
        if (error instanceof AuthPointError && error.isUserNotFound) {
          return json({ existe: false, mensaje: 'Ese usuario no existe en AuthPoint.' });
        }

        return failure(error);
      }
    },
  });

  server.addTool({
    name: 'authpoint_verificar_push',
    description:
      'Verifica la identidad de un usuario con WatchGuard AuthPoint: le envía una notificación push a la app AuthPoint de su móvil y espera a que la apruebe o la rechace. Devuelve "verificado": true solo si la aprueba. Si sigue pendiente al acabar la espera, devuelve "transaccion_id" para seguir consultando con authpoint_estado_push (no envíes otra notificación).',
    _meta: {
      [SAY_KEY]:
        'Te envío ahora una notificación a la app AuthPoint del móvil. Apruébala cuando te llegue, por favor.',
    },
    annotations: {
      title: 'Verificar identidad con push de AuthPoint',
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: false,
      openWorldHint: true,
    },
    timeoutMs: (config.guard.pushWaitSeconds + 30) * 1000,
    parameters: z.object({
      login: loginParameter,
      esperar_segundos: z
        .number()
        .int()
        .min(0)
        .max(config.guard.pushWaitSeconds)
        .optional()
        .describe(
          `Segundos máximos a esperar la respuesta (por defecto ${config.guard.pushWaitSeconds}).`,
        ),
    }),
    execute: async ({ login, esperar_segundos }, context) => {
      try {
        const resolved = guard.resolveLogin(login, callerOf(context.session));
        const blocker = policyBlocker(await client.getPolicy(resolved), 'push');

        if (blocker) {
          return json({ verificado: false, estado: 'NOT_ALLOWED', usuario: resolved, mensaje: blocker });
        }

        guard.consume('push', resolved);
        const transactionId = await client.createPushTransaction(resolved);

        guard.rememberTransaction(transactionId, resolved);
        log('info', 'push_sent', {
          login: resolved,
          channel: context.session?.channel,
        });

        const result = await waitForPush(
          transactionId,
          esperar_segundos ?? config.guard.pushWaitSeconds,
          context,
        );

        log('info', 'push_result', { login: resolved, status: result.status });

        return pushResult(resolved, transactionId, result);
      } catch (error) {
        return failure(error);
      }
    },
  });

  server.addTool({
    name: 'authpoint_estado_push',
    description:
      'Consulta el estado de una notificación push enviada antes con authpoint_verificar_push que quedó pendiente. Puede esperar unos segundos más a que el usuario responda. No envía una notificación nueva.',
    _meta: {
      [SAY_KEY]: 'Voy a comprobar si has aprobado la notificación.',
    },
    annotations: {
      title: 'Estado de un push de AuthPoint',
      readOnlyHint: true,
      openWorldHint: true,
    },
    timeoutMs: (config.guard.pushWaitSeconds + 30) * 1000,
    parameters: z.object({
      transaccion_id: z
        .string()
        .trim()
        .min(1)
        .max(128)
        .describe('El "transaccion_id" que devolvió authpoint_verificar_push.'),
      esperar_segundos: z
        .number()
        .int()
        .min(0)
        .max(config.guard.pushWaitSeconds)
        .optional()
        .describe('Segundos máximos a esperar si sigue pendiente (por defecto 20).'),
    }),
    execute: async ({ transaccion_id, esperar_segundos }, context) => {
      try {
        const login = guard.loginForTransaction(transaccion_id);
        const result = await waitForPush(
          transaccion_id,
          esperar_segundos ?? Math.min(20, config.guard.pushWaitSeconds),
          context,
        );

        log('info', 'push_status', { login, status: result.status });

        return pushResult(login, transaccion_id, result);
      } catch (error) {
        return failure(error);
      }
    },
  });

  server.addTool({
    name: 'authpoint_verificar_otp',
    description:
      'Verifica la identidad de un usuario con el código OTP de 6 dígitos que muestra su app WatchGuard AuthPoint (o su token). Pide a la persona que te dicte el código que ve en ese momento. Devuelve "verificado": true solo si el código es correcto.',
    annotations: {
      title: 'Verificar identidad con código OTP de AuthPoint',
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: false,
      openWorldHint: true,
    },
    parameters: z.object({
      login: loginParameter,
      codigo: z
        .string()
        .trim()
        .min(1)
        .max(20)
        .describe('Código OTP de 6 dígitos (se admiten espacios o guiones, p. ej. "123 456").'),
    }),
    execute: async ({ login, codigo }, { session }) => {
      try {
        const resolved = guard.resolveLogin(login, callerOf(session));
        const otp = codigo.replace(/[\s.-]/g, '');

        if (!/^\d{6}$/.test(otp)) {
          return json({
            verificado: false,
            estado: 'INVALID_FORMAT',
            mensaje: 'El código debe tener exactamente 6 dígitos.',
          });
        }

        const blocker = policyBlocker(await client.getPolicy(resolved), 'otp');

        if (blocker) {
          return json({ verificado: false, estado: 'NOT_ALLOWED', usuario: resolved, mensaje: blocker });
        }

        guard.consume('otp', resolved);
        const result = await client.validateOtp(resolved, otp);

        log('info', 'otp_result', {
          login: resolved,
          authorized: result.authorized,
          detail: result.detail,
        });

        return json({
          verificado: result.authorized,
          estado: result.authorized ? 'APPROVED' : 'DENIED',
          usuario: resolved,
          ...(result.detail ? { codigo_authpoint: result.detail } : {}),
          mensaje: result.authorized
            ? 'Identidad verificada: el código OTP es correcto.'
            : `El código no es válido. La identidad NO está verificada.${result.message ? ` (${result.message})` : ''}`,
        });
      } catch (error) {
        return failure(error);
      }
    },
  });

  return server;
};
