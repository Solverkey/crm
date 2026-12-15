import assert from 'node:assert/strict';
import { test } from 'node:test';

import { AuthPointClient } from '../src/authpoint.js';
import { loadConfig } from '../src/config.js';
import { Guard, GuardError } from '../src/guard.js';

const baseEnv = {
  MCP_AUTH_TOKEN: 'x'.repeat(32),
  WATCHGUARD_ACCESS_ID: 'id_rw',
  WATCHGUARD_ACCESS_PASSWORD: 'secret',
  WATCHGUARD_API_KEY: 'key',
  WATCHGUARD_ACCOUNT_ID: 'WGC-1-abc',
  AUTHPOINT_RESOURCE_ID: '123',
};

type Call = { url: string; init: RequestInit | undefined };

const fakeFetch = (
  handler: (url: string, init?: RequestInit) => { status: number; body?: unknown },
) => {
  const calls: Call[] = [];
  const impl = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);

    calls.push({ url, init });

    if (url.endsWith('/oauth/token')) {
      return new Response(
        JSON.stringify({ access_token: 'tok', expires_in: 3600 }),
        { status: 200 },
      );
    }

    const { status, body } = handler(url, init);

    return new Response(body === undefined ? '' : JSON.stringify(body), {
      status,
    });
  }) as typeof fetch;

  return { impl, calls };
};

test('config: exige token MCP y credenciales', () => {
  assert.throws(() => loadConfig({ ...baseEnv, MCP_AUTH_TOKEN: 'corto' }));
  assert.throws(() => loadConfig({ ...baseEnv, WATCHGUARD_API_KEY: '' }));

  const config = loadConfig({
    ...baseEnv,
    AUTHPOINT_ALLOWED_LOGINS: 'Ana@Empresa.es, @soporte.es',
    AUTHPOINT_CALLER_PHONE_LOGINS: '+34 600 11 22 33=ana@empresa.es',
  });

  assert.deepEqual(config.guard.allowedLogins, ['ana@empresa.es', '@soporte.es']);
  assert.equal(
    config.guard.callerPhoneLogins.get('+34600112233'),
    'ana@empresa.es',
  );
});

test('guard: lista de permitidos por login exacto y por dominio', () => {
  const guard = new Guard(
    loadConfig({ ...baseEnv, AUTHPOINT_ALLOWED_LOGINS: 'jdoe,@soporte.es' }).guard,
  );

  assert.equal(guard.resolveLogin('JDoe', {}), 'jdoe');
  assert.equal(guard.resolveLogin('luis@soporte.es', {}), 'luis@soporte.es');
  assert.throws(
    () => guard.resolveLogin('otro@fuera.com', {}),
    (error: unknown) =>
      error instanceof GuardError && error.reason === 'LOGIN_NOT_ALLOWED',
  );
});

test('guard: login por teléfono y exigencia de coincidencia', () => {
  const guard = new Guard(
    loadConfig({
      ...baseEnv,
      AUTHPOINT_CALLER_PHONE_LOGINS: '+34600112233=ana',
      AUTHPOINT_REQUIRE_PHONE_MATCH: 'true',
    }).guard,
  );

  assert.equal(guard.resolveLogin(undefined, { callerPhone: '+34600112233' }), 'ana');
  assert.throws(
    () => guard.resolveLogin('pepe', { callerPhone: '+34600112233' }),
    (error: unknown) =>
      error instanceof GuardError && error.reason === 'PHONE_MISMATCH',
  );
  assert.throws(
    () => guard.resolveLogin(undefined, {}),
    (error: unknown) =>
      error instanceof GuardError && error.reason === 'LOGIN_REQUIRED',
  );
});

test('guard: limita pushes por usuario en la ventana', () => {
  let now = 0;
  const guard = new Guard(
    loadConfig({ ...baseEnv, AUTHPOINT_MAX_PUSH_PER_WINDOW: '2' }).guard,
    () => now,
  );

  guard.consume('push', 'ana');
  guard.consume('push', 'ana');
  assert.throws(() => guard.consume('push', 'ana'), GuardError);
  guard.consume('push', 'luis');
  now += 601_000;
  guard.consume('push', 'ana');
});

test('guard: solo acepta transacciones propias', () => {
  const guard = new Guard(loadConfig(baseEnv).guard);

  guard.rememberTransaction('tx-1', 'ana');
  assert.equal(guard.loginForTransaction('tx-1'), 'ana');
  assert.throws(() => guard.loginForTransaction('tx-ajena'), GuardError);
});

test('cliente: crea push con cabeceras y ruta correctas', async () => {
  const config = loadConfig(baseEnv);
  const { impl, calls } = fakeFetch(() => ({
    status: 200,
    body: { transactionId: 'tx-1' },
  }));
  const client = new AuthPointClient(config.authpoint, impl);

  assert.equal(await client.createPushTransaction('ana'), 'tx-1');

  const call = calls.at(-1)!;
  const headers = call.init?.headers as Record<string, string>;

  assert.equal(
    call.url,
    'https://api.deu.cloud.watchguard.com/rest/authpoint/authentication/v1/accounts/WGC-1-abc/resources/123/transactions',
  );
  assert.equal(headers.Authorization, 'Bearer tok');
  assert.equal(headers['WatchGuard-API-Key'], 'key');
  assert.deepEqual(JSON.parse(String(call.init?.body)), {
    login: 'ana',
    password: '',
    type: 'PUSH',
    clientInfoRequest: { machineName: 'SKAI' },
  });
  assert.equal(
    (calls[0]!.init?.headers as Record<string, string>).Authorization,
    `Basic ${Buffer.from('id_rw:secret').toString('base64')}`,
  );
});

test('cliente: interpreta los estados del push', async () => {
  const config = loadConfig(baseEnv);
  const responses: Record<string, { status: number; body?: unknown }> = {
    pending: { status: 202 },
    ok: { status: 200, body: { authenticationResult: 'AUTHORIZED' } },
    denied: { status: 403, body: { detail: '201.055.008', title: 'x' } },
    expired: { status: 403, body: { detail: '201.045.002', title: 'x' } },
    other: { status: 403, body: { detail: '201.005.001', title: 'x' } },
  };
  const { impl } = fakeFetch((url) => responses[url.split('/').at(-1)!]!);
  const client = new AuthPointClient(config.authpoint, impl);

  assert.equal((await client.getPushStatus('pending')).status, 'PENDING');
  assert.equal((await client.getPushStatus('ok')).status, 'APPROVED');
  assert.equal((await client.getPushStatus('denied')).status, 'DENIED');
  assert.equal((await client.getPushStatus('expired')).status, 'EXPIRED');
  assert.equal((await client.getPushStatus('other')).status, 'FAILED');
});

test('cliente: OTP correcto e incorrecto', async () => {
  const config = loadConfig(baseEnv);
  const { impl } = fakeFetch((_url, init) => {
    const body = JSON.parse(String(init?.body)) as { otp: string };

    return body.otp === '123456'
      ? { status: 200, body: { authenticationResult: 'AUTHORIZED' } }
      : { status: 403, body: { detail: '201.005.001', title: 'MFA did not authorize' } };
  });
  const client = new AuthPointClient(config.authpoint, impl);

  assert.deepEqual(await client.validateOtp('ana', '123456'), { authorized: true });
  assert.equal((await client.validateOtp('ana', '000000')).authorized, false);
});

test('cliente: renueva el token una vez ante un 401', async () => {
  const config = loadConfig(baseEnv);
  let apiCalls = 0;
  const { impl, calls } = fakeFetch(() => {
    apiCalls += 1;

    return apiCalls === 1
      ? { status: 401 }
      : { status: 200, body: { username: 'ana', hasPolicy: true } };
  });
  const client = new AuthPointClient(config.authpoint, impl);

  assert.equal((await client.getPolicy('ana')).username, 'ana');
  assert.equal(calls.filter((c) => c.url.endsWith('/oauth/token')).length, 2);
});
