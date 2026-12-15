// Cliente mínimo de la Authentication API de WatchGuard AuthPoint.
// Referencia: https://www.watchguard.com/help/docs/API/Content/en-US/multi-factor_authentication/authentication/v1/authentication.html

import type { Config } from './config.js';

type FetchLike = typeof fetch;

export type AuthPointPolicy = {
  username?: string;
  email?: string;
  hasPolicy?: boolean;
  policyResponse?: {
    password?: boolean;
    otp?: boolean;
    qrCode?: boolean;
    push?: boolean;
  };
  isInQuarantine?: boolean;
  isAllowedToAuthenticate?: boolean;
  isInForgotToken?: boolean;
  isBlocked?: boolean;
  isOverallocated?: boolean;
  isInOverallocated?: boolean;
};

export type PushStatus =
  | 'APPROVED'
  | 'PENDING'
  | 'DENIED'
  | 'EXPIRED'
  | 'FAILED';

// Códigos de error documentados por WatchGuard (campo "detail").
const PUSH_PENDING_CODES = new Set(['201.045.014', '201.045.015']);
const PUSH_DENIED_CODES = new Set(['201.055.008']);
const PUSH_EXPIRED_CODES = new Set([
  '201.045.002',
  '201.045.016',
  '201.045.017',
]);
const USER_NOT_FOUND_CODES = new Set([
  '201.025.012',
  '201.045.011',
  '201.055.007',
  '201.055.012',
  '201.115.009',
]);

const ERROR_MESSAGES: Record<string, string> = {
  '201.005.001': 'El intento de autenticación no está autorizado.',
  '201.005.015': 'El código OTP no tiene el formato correcto.',
  '201.005.019': 'El usuario está bloqueado en AuthPoint.',
  '201.045.002': 'La autenticación ha caducado.',
  '201.045.003': 'La autenticación no está autorizada.',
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
  '201.115.010': 'No hay política de autenticación para este usuario y recurso.',
  '201.115.011': 'El usuario supera las licencias asignadas.',
  '201.115.013':
    'La credencial de WatchGuard no tiene permiso de escritura (hace falta el Access ID de lectura-escritura).',
  '201.115.014': 'El código OTP no tiene el formato correcto.',
  '201.115.015': 'El código OTP debe tener seis dígitos.',
};

export class AuthPointError extends Error {
  readonly status: number;
  readonly code: string | undefined;

  constructor(status: number, code: string | undefined, title: string) {
    super(
      (code && ERROR_MESSAGES[code]) ||
        title ||
        `Error de AuthPoint (HTTP ${status})`,
    );
    this.name = 'AuthPointError';
    this.status = status;
    this.code = code;
  }

  get isUserNotFound(): boolean {
    return this.code !== undefined && USER_NOT_FOUND_CODES.has(this.code);
  }
}

type ApiResponse = {
  status: number;
  body: Record<string, unknown> | undefined;
};

const parseJson = (text: string): Record<string, unknown> | undefined => {
  if (!text) {
    return undefined;
  }

  try {
    const parsed: unknown = JSON.parse(text);

    return parsed && typeof parsed === 'object'
      ? (parsed as Record<string, unknown>)
      : undefined;
  } catch {
    return undefined;
  }
};

const errorFrom = (response: ApiResponse): AuthPointError => {
  const detail = response.body?.detail;
  const title = response.body?.title;

  return new AuthPointError(
    response.status,
    typeof detail === 'string' ? detail : undefined,
    typeof title === 'string' ? title : '',
  );
};

const isAuthorized = (body: Record<string, unknown> | undefined): boolean =>
  body?.authenticationResult === 'AUTHORIZED' ||
  body?.pushResult === 'AUTHORIZED';

export class AuthPointClient {
  private accessToken: string | undefined;
  private accessTokenExpiresAt = 0;
  private tokenRequest: Promise<string> | undefined;

  constructor(
    private readonly config: Config['authpoint'],
    private readonly fetchImpl: FetchLike = fetch,
  ) {}

  private get authenticationBaseUrl(): string {
    const accountId = encodeURIComponent(this.config.accountId);
    const resourceId = encodeURIComponent(this.config.resourceId);

    return `${this.config.apiBaseUrl}/authpoint/authentication/v1/accounts/${accountId}/resources/${resourceId}`;
  }

  private async fetchToken(): Promise<string> {
    const basic = Buffer.from(
      `${this.config.accessId}:${this.config.password}`,
    ).toString('base64');

    const response = await this.fetchImpl(this.config.tokenUrl, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${basic}`,
        Accept: 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: 'grant_type=client_credentials&scope=api-access',
      signal: AbortSignal.timeout(this.config.requestTimeoutMs),
    });

    const body = parseJson(await response.text());
    const token = body?.access_token;

    if (!response.ok || typeof token !== 'string') {
      throw new AuthPointError(
        response.status,
        undefined,
        'No se ha podido obtener el token de WatchGuard Cloud (revisa Access ID y contraseña).',
      );
    }

    const expiresIn =
      typeof body?.expires_in === 'number' ? body.expires_in : 3600;

    this.accessToken = token;
    // Renovamos un minuto antes de que caduque.
    this.accessTokenExpiresAt = Date.now() + Math.max(expiresIn - 60, 30) * 1000;

    return token;
  }

  private async getToken(forceRefresh = false): Promise<string> {
    if (
      !forceRefresh &&
      this.accessToken &&
      Date.now() < this.accessTokenExpiresAt
    ) {
      return this.accessToken;
    }

    // Una sola petición de token a la vez aunque lleguen varias tools juntas.
    this.tokenRequest ??= this.fetchToken().finally(() => {
      this.tokenRequest = undefined;
    });

    return this.tokenRequest;
  }

  private async request(
    method: 'GET' | 'POST',
    path: string,
    payload?: Record<string, unknown>,
  ): Promise<ApiResponse> {
    const send = async (token: string): Promise<ApiResponse> => {
      const response = await this.fetchImpl(
        `${this.authenticationBaseUrl}${path}`,
        {
          method,
          headers: {
            Authorization: `Bearer ${token}`,
            'WatchGuard-API-Key': this.config.apiKey,
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: payload ? JSON.stringify(payload) : undefined,
          signal: AbortSignal.timeout(this.config.requestTimeoutMs),
        },
      );

      return { status: response.status, body: parseJson(await response.text()) };
    };

    const first = await send(await this.getToken());

    if (first.status !== 401) {
      return first;
    }

    // Token caducado o revocado: se pide otro y se reintenta una vez.
    return send(await this.getToken(true));
  }

  async getPolicy(login: string): Promise<AuthPointPolicy> {
    const response = await this.request('POST', '/authenticationpolicy', {
      login,
    });

    if (response.status !== 200) {
      throw errorFrom(response);
    }

    return (response.body ?? {}) as AuthPointPolicy;
  }

  async createPushTransaction(login: string): Promise<string> {
    const response = await this.request('POST', '/transactions', {
      login,
      // La doc pide el campo vacío cuando la política no exige contraseña.
      password: '',
      type: 'PUSH',
      clientInfoRequest: {
        machineName: this.config.pushMachineName,
      },
    });

    const transactionId = response.body?.transactionId;

    if (
      response.status >= 200 &&
      response.status < 300 &&
      typeof transactionId === 'string'
    ) {
      return transactionId;
    }

    throw errorFrom(response);
  }

  async getPushStatus(
    transactionId: string,
  ): Promise<{ status: PushStatus; detail?: string; message?: string }> {
    const response = await this.request(
      'GET',
      `/transactions/${encodeURIComponent(transactionId)}`,
    );

    if (response.status === 202) {
      return { status: 'PENDING' };
    }

    if (response.status === 200) {
      return isAuthorized(response.body)
        ? { status: 'APPROVED' }
        : { status: 'PENDING' };
    }

    const error = errorFrom(response);
    const code = error.code;

    if (code && PUSH_PENDING_CODES.has(code)) {
      return { status: 'PENDING', detail: code };
    }

    if (code && PUSH_DENIED_CODES.has(code)) {
      return { status: 'DENIED', detail: code, message: error.message };
    }

    if (code && PUSH_EXPIRED_CODES.has(code)) {
      return { status: 'EXPIRED', detail: code, message: error.message };
    }

    if (response.status === 403) {
      return { status: 'FAILED', detail: code, message: error.message };
    }

    throw error;
  }

  async validateOtp(
    login: string,
    otp: string,
  ): Promise<{ authorized: boolean; detail?: string; message?: string }> {
    const response = await this.request('POST', '/otp', {
      login,
      password: '',
      otp,
    });

    if (response.status === 200 && isAuthorized(response.body)) {
      return { authorized: true };
    }

    if (response.status === 403) {
      const error = errorFrom(response);

      return { authorized: false, detail: error.code, message: error.message };
    }

    throw errorFrom(response);
  }
}
