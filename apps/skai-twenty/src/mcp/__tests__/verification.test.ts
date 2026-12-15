import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const db = vi.hoisted(() => ({
  verifications: [] as Record<string, any>[],
  listRecords: vi.fn(),
  createRecord: vi.fn(),
  updateRecord: vi.fn(),
}));

vi.mock('src/lib/twenty', () => ({
  listRecords: db.listRecords,
  createRecord: db.createRecord,
  updateRecord: db.updateRecord,
  relationId: (r: any, f: string) => r?.[`${f}Id`],
}));

import { AuthPointClient, policyBlocker } from 'src/lib/authpoint';
import type { Caller } from 'src/mcp/identity';
import { ticketIdentityCheck, VERIFICATION_TOOLS, verificationHint } from 'src/mcp/verification';

const tool = (name: string) => VERIFICATION_TOOLS.find((t) => t.name === name)!;

const ENV = {
  WATCHGUARD_API_URL: 'https://api.deu.cloud.watchguard.com',
  WATCHGUARD_ACCESS_ID: 'id_rw',
  WATCHGUARD_ACCESS_PASSWORD: 'secret',
  WATCHGUARD_API_KEY: 'key',
  WATCHGUARD_ACCOUNT_ID: 'WGC-1-abc',
  AUTHPOINT_RESOURCE_ID: '123',
};

const caller = (authpointLogin?: string): Caller => ({
  channel: 'PHONE',
  phone: '+34600112233',
  person: { id: 'p1', name: { firstName: 'Ana', lastName: 'López' }, authpointLogin },
});

type Reply = { status: number; body?: unknown };
let replies: Record<string, Reply | Reply[]>;
let calls: { url: string; body?: any }[];

const fakeFetch = vi.fn(async (input: string | URL | Request, init?: RequestInit) => {
  const url = String(input);
  if (url.endsWith('/oauth/token')) {
    return new Response(JSON.stringify({ access_token: 'tok', expires_in: 3600 }), { status: 200 });
  }
  calls.push({ url, body: init?.body ? JSON.parse(String(init.body)) : undefined });
  const key = Object.keys(replies).find((k) => url.includes(k));
  const entry = key ? replies[key] : { status: 500 };
  const reply = Array.isArray(entry) ? (entry.length > 1 ? entry.shift()! : entry[0]) : entry;
  return new Response(reply.body === undefined ? '' : JSON.stringify(reply.body), { status: reply.status });
});

const OPEN_POLICY = { status: 200, body: { hasPolicy: true, isAllowedToAuthenticate: true, policyResponse: { push: true, otp: true, password: false } } };

beforeEach(() => {
  Object.assign(process.env, ENV);
  vi.stubGlobal('fetch', fakeFetch);
  vi.useFakeTimers({ toFake: ['setTimeout', 'Date'] });
  calls = [];
  db.verifications = [];
  db.listRecords.mockImplementation(async () => [...db.verifications].reverse());
  db.createRecord.mockImplementation(async (_n: string, data: any) => {
    const row = { id: `v${db.verifications.length + 1}`, createdAt: new Date().toISOString(), ...data };
    db.verifications.push(row);
    return row;
  });
  db.updateRecord.mockImplementation(async (_n: string, id: string, data: any) => {
    const row = db.verifications.find((v) => v.id === id);
    Object.assign(row ?? {}, data);
    return row;
  });
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  for (const k of Object.keys(ENV)) delete process.env[k];
});

// Ejecuta la tool avanzando los temporizadores de la espera del push.
const run = async (name: string, args: Record<string, any>, who: Caller) => {
  const promise = tool(name).run(args, who);
  await vi.runAllTimersAsync();
  return promise;
};

describe('verificación AuthPoint', () => {
  it('no verifica a quien no tiene usuario de AuthPoint en su ficha', async () => {
    const r = await run('verificar_identidad_push', {}, caller());
    expect(r.data).toMatchObject({ verified: false, status: 'NOT_AVAILABLE' });
    expect(calls).toHaveLength(0);
  });

  it('no verifica si quien llama no está identificado por teléfono', async () => {
    const r = await run('verificar_identidad_otp', { codigo: '123456' }, { channel: 'WEB' });
    expect(r.data).toMatchObject({ verified: false, status: 'NOT_AVAILABLE' });
  });

  it('push aprobado: usa el login de la ficha y lo registra como verificado', async () => {
    replies = {
      '/authenticationpolicy': OPEN_POLICY,
      '/transactions/tx-1': [{ status: 202 }, { status: 200, body: { authenticationResult: 'AUTHORIZED' } }],
      '/transactions': { status: 200, body: { transactionId: 'tx-1' } },
    };
    const r = await run('verificar_identidad_push', {}, caller('ana@empresa.es'));
    expect(r.data).toMatchObject({ verified: true, status: 'APPROVED', login: 'ana@empresa.es' });
    const push = calls.find((c) => c.url.endsWith('/transactions'));
    expect(push?.body).toMatchObject({ login: 'ana@empresa.es', password: '', type: 'PUSH' });
    expect(db.verifications[0]).toMatchObject({ method: 'PUSH', status: 'APPROVED', personId: 'p1', transactionId: 'tx-1' });
  });

  it('push sin respuesta: queda pendiente y estado_verificacion lo resuelve sin mandar otro', async () => {
    replies = {
      '/authenticationpolicy': OPEN_POLICY,
      '/transactions/tx-1': { status: 202 },
      '/transactions': { status: 200, body: { transactionId: 'tx-1' } },
    };
    const first = await run('verificar_identidad_push', {}, caller('ana'));
    expect(first.data).toMatchObject({ verified: false, status: 'PENDING' });

    replies['/transactions/tx-1'] = { status: 403, body: { detail: '201.055.008', title: 'x' } };
    const second = await run('estado_verificacion', {}, caller('ana'));
    expect(second.data).toMatchObject({ verified: false, status: 'DENIED' });
    expect(calls.filter((c) => c.url.endsWith('/transactions'))).toHaveLength(1);
    expect(db.verifications[0].status).toBe('DENIED');
  });

  it('limita los pushes por contacto', async () => {
    const old = new Date(Date.now() - 3 * 60 * 1000).toISOString();
    db.verifications = [1, 2, 3].map((i) => ({ id: `v${i}`, method: 'PUSH', status: 'EXPIRED', createdAt: old }));
    const r = await run('verificar_identidad_push', {}, caller('ana'));
    expect(r.data).toMatchObject({ verified: false, status: 'RATE_LIMITED' });
    expect(calls.some((c) => c.url.endsWith('/transactions'))).toBe(false);
  });

  it('OTP: formato, código correcto e incorrecto', async () => {
    expect((await run('verificar_identidad_otp', { codigo: '12 34' }, caller('ana'))).data).toMatchObject({
      status: 'INVALID_FORMAT',
    });

    replies = { '/authenticationpolicy': OPEN_POLICY, '/otp': { status: 200, body: { authenticationResult: 'AUTHORIZED' } } };
    const ok = await run('verificar_identidad_otp', { codigo: '123 456' }, caller('ana'));
    expect(ok.data).toMatchObject({ verified: true, status: 'APPROVED' });
    expect(calls.find((c) => c.url.endsWith('/otp'))?.body).toEqual({ login: 'ana', password: '', otp: '123456' });

    replies['/otp'] = { status: 403, body: { detail: '201.005.001', title: 'MFA did not authorize' } };
    const bad = await run('verificar_identidad_otp', { codigo: '000000' }, caller('ana'));
    expect(bad.data).toMatchObject({ verified: false, status: 'DENIED' });
  });

  it('respeta la política: sin push permitido no lo envía', async () => {
    replies = { '/authenticationpolicy': { status: 200, body: { hasPolicy: true, policyResponse: { push: false, otp: true } } } };
    const r = await run('verificar_identidad_push', {}, caller('ana'));
    expect(r.data).toMatchObject({ verified: false, status: 'NOT_AVAILABLE' });
    expect(policyBlocker({ policyResponse: { password: true, push: true } }, 'push')).toMatch(/contraseña/);
  });

  it('política con contraseña y push: intenta el push sin contraseña', async () => {
    const withPassword = { status: 200, body: { hasPolicy: true, isAllowedToAuthenticate: true, policyResponse: { password: true, push: true } } };
    replies = { '/authenticationpolicy': withPassword, '/transactions': { status: 403, body: { detail: '201.005.001', title: 'MFA did not authorize' } } };
    const rejected = await run('verificar_identidad_push', {}, caller('ana'));
    expect(calls.some((c) => c.url.endsWith('/transactions'))).toBe(true);
    expect(rejected.data).toMatchObject({ verified: false, status: 'NOT_AVAILABLE' });
    expect(rejected.text).toMatch(/contraseña/);
  });

  it('identificar_usuario solo sugiere verificar si hay login y configuración', () => {
    expect(verificationHint(caller('ana'))).toMatch(/verificar_identidad_push/);
    expect(verificationHint(caller())).toBe('');
  });

  it('el cliente interpreta los estados del push', async () => {
    replies = {
      '/transactions/a': { status: 202 },
      '/transactions/b': { status: 403, body: { detail: '201.045.002' } },
      '/transactions/c': { status: 403, body: { detail: '201.005.001' } },
    };
    const client = new AuthPointClient();
    expect((await client.pushStatus('a')).status).toBe('PENDING');
    expect((await client.pushStatus('b')).status).toBe('EXPIRED');
    expect((await client.pushStatus('c')).status).toBe('FAILED');
  });

  it('abrir ticket: exige verificación reciente solo a quien tiene AuthPoint', async () => {
    // Sin AuthPoint: se abre, con nota de que no se verificó.
    const sinAuthPoint = await ticketIdentityCheck(caller());
    expect(sinAuthPoint.allowed).toBe(true);
    expect(sinAuthPoint.note).toMatch(/no verificada/);

    // Con AuthPoint y sin verificar: no se abre.
    replies = { '/authenticationpolicy': OPEN_POLICY };
    expect((await ticketIdentityCheck(caller('ana'))).allowed).toBe(false);

    // Si AuthPoint no responde, tampoco.
    replies = { '/authenticationpolicy': { status: 500 } };
    expect((await ticketIdentityCheck(caller('ana'))).allowed).toBe(false);

    // Si su política no deja verificarle (pide contraseña): se abre, con el motivo.
    replies = { '/authenticationpolicy': { status: 200, body: { hasPolicy: true, policyResponse: { password: true, push: true, otp: true } } } };
    const bloqueado = await ticketIdentityCheck(caller('ana'));
    expect(bloqueado.allowed).toBe(true);
    expect(bloqueado.note).toMatch(/NO verificada.*contraseña/);

    // Con una verificación aprobada reciente: se abre y queda anotado.
    db.verifications.push({ id: 'v1', status: 'APPROVED', method: 'PUSH', createdAt: new Date().toISOString(), personId: 'p1' });
    const verificado = await ticketIdentityCheck(caller('ana'));
    expect(verificado.allowed).toBe(true);
    expect(verificado.note).toMatch(/verificada con WatchGuard AuthPoint \(notificación push\)/);

    // La consulta busca solo aprobadas de esa persona en la última media hora.
    const [, query] = db.listRecords.mock.calls.at(-1)!;
    expect(query.filter).toMatch(/personId\[eq\]:"p1"/);
    expect(query.filter).toMatch(/status\[eq\]:"APPROVED"/);
    expect(query.filter).toMatch(/createdAt\[gte\]/);
  });
});
