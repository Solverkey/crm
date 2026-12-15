// Configuración del spoke, leída solo de variables de entorno.
// Ninguna credencial va en el código ni en el repositorio.

export type Config = {
  authpoint: {
    tokenUrl: string;
    apiBaseUrl: string;
    accessId: string;
    password: string;
    apiKey: string;
    accountId: string;
    resourceId: string;
    requestTimeoutMs: number;
    pushMachineName: string;
  };
  mcp: {
    authToken: string | undefined;
    port: number;
    host: string;
    transport: 'httpStream' | 'stdio';
  };
  guard: {
    allowedLogins: string[];
    callerPhoneLogins: Map<string, string>;
    requirePhoneMatch: boolean;
    maxPushPerWindow: number;
    maxOtpPerWindow: number;
    windowSeconds: number;
    pushWaitSeconds: number;
    pushPollIntervalMs: number;
  };
};

const required = (env: NodeJS.ProcessEnv, name: string): string => {
  const value = env[name]?.trim();

  if (!value) {
    throw new Error(`Falta la variable de entorno ${name}`);
  }

  return value;
};

const intFrom = (
  env: NodeJS.ProcessEnv,
  name: string,
  fallback: number,
): number => {
  const raw = env[name]?.trim();

  if (!raw) {
    return fallback;
  }

  const value = Number.parseInt(raw, 10);

  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${name} debe ser un entero >= 0 (valor: "${raw}")`);
  }

  return value;
};

const listFrom = (raw: string | undefined): string[] =>
  (raw ?? '')
    .split(/[,;\n]/)
    .map((item) => item.trim().toLowerCase())
    .filter((item) => item.length > 0);

// Normaliza un teléfono a dígitos con "+" delante, para comparar
// "+34 600 11 22 33" con "+34600112233" (formato E.164 de X-Caller-Phone).
export const normalizePhone = (phone: string): string => {
  const digits = phone.replace(/[^\d]/g, '');

  return digits.length > 0 ? `+${digits}` : '';
};

// AUTHPOINT_CALLER_PHONE_LOGINS="+34600112233=jdoe,+34600445566=ana@empresa.es"
const phoneMapFrom = (raw: string | undefined): Map<string, string> => {
  const map = new Map<string, string>();

  for (const entry of (raw ?? '').split(/[,;\n]/)) {
    const trimmed = entry.trim();

    if (!trimmed) {
      continue;
    }

    const separator = trimmed.indexOf('=');

    if (separator <= 0) {
      throw new Error(
        `AUTHPOINT_CALLER_PHONE_LOGINS: entrada no válida "${trimmed}" (formato telefono=login)`,
      );
    }

    const phone = normalizePhone(trimmed.slice(0, separator));
    const login = trimmed.slice(separator + 1).trim().toLowerCase();

    if (!phone || !login) {
      throw new Error(
        `AUTHPOINT_CALLER_PHONE_LOGINS: entrada no válida "${trimmed}"`,
      );
    }

    map.set(phone, login);
  }

  return map;
};

export const loadConfig = (env: NodeJS.ProcessEnv = process.env): Config => {
  const transport = (env.MCP_TRANSPORT?.trim() || 'httpStream') as
    | 'httpStream'
    | 'stdio';

  if (transport !== 'httpStream' && transport !== 'stdio') {
    throw new Error('MCP_TRANSPORT debe ser "httpStream" o "stdio"');
  }

  const authToken = env.MCP_AUTH_TOKEN?.trim() || undefined;

  if (transport === 'httpStream' && (!authToken || authToken.length < 24)) {
    throw new Error(
      'MCP_AUTH_TOKEN es obligatorio en modo HTTP y debe tener al menos 24 caracteres',
    );
  }

  const apiBaseUrl = (
    env.WATCHGUARD_API_BASE_URL?.trim() ||
    'https://api.deu.cloud.watchguard.com/rest/'
  ).replace(/\/+$/, '');

  return {
    authpoint: {
      tokenUrl:
        env.WATCHGUARD_TOKEN_URL?.trim() ||
        'https://api.deu.cloud.watchguard.com/oauth/token',
      apiBaseUrl,
      accessId: required(env, 'WATCHGUARD_ACCESS_ID'),
      password: required(env, 'WATCHGUARD_ACCESS_PASSWORD'),
      apiKey: required(env, 'WATCHGUARD_API_KEY'),
      accountId: required(env, 'WATCHGUARD_ACCOUNT_ID'),
      resourceId: required(env, 'AUTHPOINT_RESOURCE_ID'),
      requestTimeoutMs: intFrom(env, 'WATCHGUARD_REQUEST_TIMEOUT_MS', 15000),
      pushMachineName: env.AUTHPOINT_PUSH_MACHINE_NAME?.trim() || 'SKAI',
    },
    mcp: {
      authToken,
      port: intFrom(env, 'PORT', 8080),
      host: env.HOST?.trim() || '0.0.0.0',
      transport,
    },
    guard: {
      allowedLogins: listFrom(env.AUTHPOINT_ALLOWED_LOGINS),
      callerPhoneLogins: phoneMapFrom(env.AUTHPOINT_CALLER_PHONE_LOGINS),
      requirePhoneMatch:
        (env.AUTHPOINT_REQUIRE_PHONE_MATCH ?? '').trim().toLowerCase() ===
        'true',
      maxPushPerWindow: intFrom(env, 'AUTHPOINT_MAX_PUSH_PER_WINDOW', 3),
      maxOtpPerWindow: intFrom(env, 'AUTHPOINT_MAX_OTP_PER_WINDOW', 5),
      windowSeconds: intFrom(env, 'AUTHPOINT_RATE_WINDOW_SECONDS', 600),
      pushWaitSeconds: Math.min(
        intFrom(env, 'AUTHPOINT_PUSH_WAIT_SECONDS', 45),
        110,
      ),
      pushPollIntervalMs: Math.max(
        intFrom(env, 'AUTHPOINT_PUSH_POLL_INTERVAL_MS', 2500),
        1000,
      ),
    },
  };
};
