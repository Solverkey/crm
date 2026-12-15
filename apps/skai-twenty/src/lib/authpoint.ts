// Cliente mínimo de la Authentication API de WatchGuard AuthPoint.
// https://www.watchguard.com/help/docs/API/Content/en-US/multi-factor_authentication/authentication/v1/authentication.html
// Credenciales en las variables de la app (WATCHGUARD_*, AUTHPOINT_RESOURCE_ID).

export type AuthPointPolicy = {
  username?: string;
  email?: string;
  hasPolicy?: boolean;
  policyResponse?: { password?: boolean; otp?: boolean; qrCode?: boolean; push?: boolean };
  isInQuarantine?: boolean;
  isAllowedToAuthenticate?: boolean;
  isBlocked?: boolean;
  isOverallocated?: boolean;
  isInOverallocated?: boolean;
};

export type PushStatus = 'APPROVED' | 'PENDING' | 'DENIED' | 'EXPIRED' | 'FAILED';

export type AuthPointConfig = {
  apiUrl: string;
  accessId?: string;
  password?: string;
  apiKey?: string;
  accountId?: string;
  resourceId?: string;
};

export const authPointConfig = (): AuthPointConfig => ({
  apiUrl: (process.env.WATCHGUARD_API_URL || 'https://api.deu.cloud.watchguard.com')
    .replace(/\/+$/, '')
    .replace(/\/rest$/, ''),
  accessId: process.env.WATCHGUARD_ACCESS_ID || undefined,
  password: process.env.WATCHGUARD_ACCESS_PASSWORD || undefined,
  apiKey: process.env.WATCHGUARD_API_KEY || undefined,
  accountId: process.env.WATCHGUARD_ACCOUNT_ID || undefined,
  resourceId: process.env.AUTHPOINT_RESOURCE_ID || undefined,
});

export const isAuthPointConfigured = (config = authPointConfig()) =>
  !!(config.accessId && config.password && config.apiKey && config.accountId && config.resourceId);

// Códigos del campo "detail" de los errores de AuthPoint.
const PUSH_PENDING = new Set(['201.045.014', '201.045.015']);
const PUSH_DENIED = new Set(['201.055.008']);
const PUSH_EXPIRED = new Set(['201.045.002', '201.045.016', '201.045.017']);
const USER_NOT_FOUND = new Set(['201.025.012', '201.045.011', '201.055.007', '201.055.012', '201.115.009']);

const MESSAGES: Record<string, string> = {
  '201.005.001': 'El intento de autenticación no está autorizado.',
  '201.005.015': 'El código OTP no tiene el formato correcto.',
  '201.005.019': 'El usuario está bloqueado en AuthPoint.',
  '201.045.002': 'La autenticación ha caducado.',
  '201.045.005': 'La autenticación ha fallado.',
  '201.045.013': 'No se ha podido enviar la notificación push.',
  '201.045.016': 'Ningún dispositivo ha recibido la notificación push.',
  '201.045.017': 'Ningún dispositivo ha respondido a la notificación push.',
  '201.045.018': 'El identificador de la transacción no es válido.',
  '201.055.006': 'El usuario está en cuarentena.',
  '201.055.008': 'El usuario ha rechazado la notificación push.',
  '201.055.009': 'El usuario supera las licencias asignadas.',
  '201.055.010': 'Transacción no encontrada.',
  '201.115.008': 'El usuario está en cuarentena.',
  '201.115.009': 'El usuario no existe en AuthPoint.',
  '201.115.010': 'No hay política de autenticación para este usuario y recurso.',
  '201.115.011': 'El usuario supera las licencias asignadas.',
  '201.115.013': 'La credencial de WatchGuard no es de lectura-escritura.',
  '201.115.014': 'El código OTP no tiene el formato correcto.',
  '201.115.015': 'El código OTP debe tener seis dígitos.',
};

export class AuthPointError extends Error {
  constructor(
    readonly status: number,
    readonly code: string | undefined,
    title: string,
  ) {
    super((code && MESSAGES[code]) || title || `Error de AuthPoint (HTTP ${status})`);
    this.name = 'AuthPointError';
  }

  get isUserNotFound() {
    return !!this.code && USER_NOT_FOUND.has(this.code);
  }
}

type ApiResponse = { status: number; body?: Record<string, any> };

const parse = (text: string): Record<string, any> | undefined => {
  try {
    const value = text ? JSON.parse(text) : undefined;
    return value && typeof value === 'object' ? value : undefined;
  } catch {
    return undefined;
  }
};

const toError = (response: ApiResponse) =>
  new AuthPointError(
    response.status,
    typeof response.body?.detail === 'string' ? response.body.detail : undefined,
    typeof response.body?.title === 'string' ? response.body.title : '',
  );

const authorized = (body?: Record<string, any>) =>
  body?.authenticationResult === 'AUTHORIZED' || body?.pushResult === 'AUTHORIZED';

const TIMEOUT_MS = 10_000;

// El token dura una hora; se reutiliza mientras el proceso siga vivo.
let cachedToken: { value: string; expiresAt: number; key: string } | undefined;

export class AuthPointClient {
  constructor(
    private readonly config: AuthPointConfig = authPointConfig(),
    private readonly fetchImpl: typeof fetch = fetch,
  ) {}

  private async token(force = false): Promise<string> {
    const key = `${this.config.apiUrl}|${this.config.accessId}`;
    if (!force && cachedToken && cachedToken.key === key && Date.now() < cachedToken.expiresAt) {
      return cachedToken.value;
    }
    const basic = Buffer.from(`${this.config.accessId}:${this.config.password}`).toString('base64');
    const response = await this.fetchImpl(`${this.config.apiUrl}/oauth/token`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${basic}`,
        Accept: 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: 'grant_type=client_credentials&scope=api-access',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const body = parse(await response.text());
    if (!response.ok || typeof body?.access_token !== 'string') {
      throw new AuthPointError(
        response.status,
        undefined,
        'WatchGuard Cloud no ha dado el token: revisa el Access ID y su contraseña en las variables de la app.',
      );
    }
    const expiresIn = typeof body.expires_in === 'number' ? body.expires_in : 3600;
    cachedToken = { value: body.access_token, expiresAt: Date.now() + Math.max(expiresIn - 60, 30) * 1000, key };
    return cachedToken.value;
  }

  private async request(method: 'GET' | 'POST', path: string, payload?: unknown): Promise<ApiResponse> {
    const accountId = encodeURIComponent(this.config.accountId ?? '');
    const resourceId = encodeURIComponent(this.config.resourceId ?? '');
    const url = `${this.config.apiUrl}/rest/authpoint/authentication/v1/accounts/${accountId}/resources/${resourceId}${path}`;
    const send = async (token: string): Promise<ApiResponse> => {
      const response = await this.fetchImpl(url, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          'WatchGuard-API-Key': this.config.apiKey ?? '',
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: payload === undefined ? undefined : JSON.stringify(payload),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      return { status: response.status, body: parse(await response.text()) };
    };
    const first = await send(await this.token());
    // Token caducado o revocado: se pide otro y se reintenta una vez.
    return first.status === 401 ? send(await this.token(true)) : first;
  }

  async policy(login: string): Promise<AuthPointPolicy> {
    const response = await this.request('POST', '/authenticationpolicy', { login });
    if (response.status !== 200) throw toError(response);
    return (response.body ?? {}) as AuthPointPolicy;
  }

  async sendPush(login: string, machineName = 'SKAI'): Promise<string> {
    // La doc pide `password` vacío cuando la política no exige contraseña.
    const response = await this.request('POST', '/transactions', {
      login,
      password: '',
      type: 'PUSH',
      clientInfoRequest: { machineName },
    });
    const id = response.body?.transactionId;
    if (response.status >= 200 && response.status < 300 && typeof id === 'string') return id;
    throw toError(response);
  }

  async pushStatus(transactionId: string): Promise<{ status: PushStatus; code?: string; message?: string }> {
    const response = await this.request('GET', `/transactions/${encodeURIComponent(transactionId)}`);
    if (response.status === 202) return { status: 'PENDING' };
    if (response.status === 200) return { status: authorized(response.body) ? 'APPROVED' : 'PENDING' };
    const error = toError(response);
    const code = error.code;
    if (code && PUSH_PENDING.has(code)) return { status: 'PENDING', code };
    if (code && PUSH_DENIED.has(code)) return { status: 'DENIED', code, message: error.message };
    if (code && PUSH_EXPIRED.has(code)) return { status: 'EXPIRED', code, message: error.message };
    if (response.status === 403) return { status: 'FAILED', code, message: error.message };
    throw error;
  }

  async checkOtp(login: string, otp: string): Promise<{ ok: boolean; code?: string; message?: string }> {
    const response = await this.request('POST', '/otp', { login, password: '', otp });
    if (response.status === 200 && authorized(response.body)) return { ok: true };
    if (response.status === 403) {
      const error = toError(response);
      return { ok: false, code: error.code, message: error.message };
    }
    throw toError(response);
  }
}

// Motivo por el que la política no deja verificar con ese método, o undefined.
export const PASSWORD_BLOCKER =
  'La política de AuthPoint de este recurso exige contraseña, y el asistente no pide contraseñas. Hay que quitarla de la política del recurso.';

export const policyBlocker = (
  policy: AuthPointPolicy,
  method: 'push' | 'otp',
  { ignorePassword = false }: { ignorePassword?: boolean } = {},
): string | undefined => {
  if (policy.isBlocked) return 'Su usuario está bloqueado en AuthPoint.';
  if (policy.isInQuarantine) return 'Su usuario está en cuarentena en AuthPoint.';
  if (policy.isOverallocated || policy.isInOverallocated) return 'Su usuario supera las licencias de AuthPoint.';
  if (policy.hasPolicy === false || policy.isAllowedToAuthenticate === false) {
    return 'Su usuario no tiene una política de AuthPoint que le permita autenticarse en este recurso.';
  }
  if (policy.policyResponse?.password && !ignorePassword) return PASSWORD_BLOCKER;
  if (method === 'push' && policy.policyResponse?.push === false) {
    return 'Su política de AuthPoint no permite notificaciones push. Usa el código OTP.';
  }
  if (method === 'otp' && policy.policyResponse?.otp === false) {
    return 'Su política de AuthPoint no permite códigos OTP. Usa la notificación push.';
  }
  return undefined;
};
