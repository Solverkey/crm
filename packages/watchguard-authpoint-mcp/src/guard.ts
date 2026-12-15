// Reglas de negocio que no dependen de AuthPoint: qué usuarios se pueden
// verificar desde SKAI, cuántos intentos, y a quién pertenece cada push.

import { normalizePhone, type Config } from './config.js';

export class GuardError extends Error {
  constructor(
    readonly reason:
      | 'LOGIN_REQUIRED'
      | 'LOGIN_NOT_ALLOWED'
      | 'PHONE_MISMATCH'
      | 'RATE_LIMITED'
      | 'TRANSACTION_UNKNOWN',
    message: string,
  ) {
    super(message);
    this.name = 'GuardError';
  }
}

export type CallerContext = {
  callerPhone?: string;
};

export class Guard {
  private readonly attempts = new Map<string, number[]>();
  private readonly transactions = new Map<
    string,
    { login: string; createdAt: number }
  >();

  constructor(
    private readonly config: Config['guard'],
    private readonly now: () => number = Date.now,
  ) {}

  isLoginAllowed(login: string): boolean {
    const normalized = login.trim().toLowerCase();

    if (this.config.allowedLogins.length === 0) {
      return true;
    }

    return this.config.allowedLogins.some((rule) =>
      rule.startsWith('@') ? normalized.endsWith(rule) : normalized === rule,
    );
  }

  loginForPhone(phone: string | undefined): string | undefined {
    if (!phone) {
      return undefined;
    }

    return this.config.callerPhoneLogins.get(normalizePhone(phone));
  }

  // Decide qué login se verifica. El login que dice el modelo se comprueba
  // contra la lista de permitidos y, si se exige, contra el teléfono que llama
  // (cabecera X-Caller-Phone que pone SKAI, no el modelo).
  resolveLogin(requested: string | undefined, caller: CallerContext): string {
    const fromPhone = this.loginForPhone(caller.callerPhone);
    const login = requested?.trim().toLowerCase() || fromPhone;

    if (!login) {
      throw new GuardError(
        'LOGIN_REQUIRED',
        'Falta el usuario de AuthPoint a verificar (login o email).',
      );
    }

    if (!this.isLoginAllowed(login)) {
      throw new GuardError(
        'LOGIN_NOT_ALLOWED',
        'Este usuario no está habilitado para verificarse desde el asistente.',
      );
    }

    if (this.config.requirePhoneMatch && fromPhone !== login) {
      throw new GuardError(
        'PHONE_MISMATCH',
        'El teléfono desde el que se contacta no corresponde a ese usuario.',
      );
    }

    return login;
  }

  // Ventana deslizante por usuario y tipo, contra el bombardeo de pushes
  // (MFA fatigue) y contra probar códigos OTP a ciegas.
  consume(kind: 'push' | 'otp', login: string): void {
    const limit =
      kind === 'push'
        ? this.config.maxPushPerWindow
        : this.config.maxOtpPerWindow;

    if (limit === 0) {
      return;
    }

    const key = `${kind}:${login}`;
    const windowMs = this.config.windowSeconds * 1000;
    const now = this.now();
    const recent = (this.attempts.get(key) ?? []).filter(
      (timestamp) => now - timestamp < windowMs,
    );

    if (recent.length >= limit) {
      const retryInSeconds = Math.ceil(
        (windowMs - (now - (recent[0] ?? now))) / 1000,
      );

      this.attempts.set(key, recent);
      throw new GuardError(
        'RATE_LIMITED',
        `Demasiados intentos de verificación para este usuario. Inténtalo de nuevo en ${Math.max(retryInSeconds, 1)} segundos.`,
      );
    }

    recent.push(now);
    this.attempts.set(key, recent);
  }

  rememberTransaction(transactionId: string, login: string): void {
    this.pruneTransactions();
    this.transactions.set(transactionId, { login, createdAt: this.now() });
  }

  // Solo se consultan pushes que ha lanzado este servidor: el modelo no puede
  // pasar un transactionId ajeno y "verificar" a otra persona.
  loginForTransaction(transactionId: string): string {
    this.pruneTransactions();
    const entry = this.transactions.get(transactionId);

    if (!entry) {
      throw new GuardError(
        'TRANSACTION_UNKNOWN',
        'No conozco esa transacción (o ha caducado). Hay que enviar una notificación nueva.',
      );
    }

    return entry.login;
  }

  private pruneTransactions(): void {
    const maxAgeMs = 10 * 60 * 1000;
    const now = this.now();

    for (const [id, entry] of this.transactions) {
      if (now - entry.createdAt > maxAgeMs) {
        this.transactions.delete(id);
      }
    }
  }
}
