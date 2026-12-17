import { createHash } from 'crypto';

// Cliente mínimo de la API pública de SKAI (campañas a demanda).
// Docs: /help/api/campanas en SKAI Central.

export type SkaiChannel = 'WHATSAPP' | 'EMAIL' | 'VOICE';

export type SkaiConfig = {
  apiUrl: string;
  apiKey?: string;
  agentId?: string;
  campaigns: Record<SkaiChannel, string | undefined>;
};

export const skaiConfig = (): SkaiConfig => ({
  // La documentación da https://api.holasoyskai.com/v1, pero ese nombre aún no
  // resuelve en DNS; la API responde en app.holasoyskai.com/api/v1.
  apiUrl: (process.env.SKAI_API_URL || 'https://app.holasoyskai.com/api/v1').replace(/\/$/, ''),
  apiKey: process.env.SKAI_API_KEY || undefined,
  agentId: process.env.SKAI_AGENT_ID || undefined,
  campaigns: {
    WHATSAPP: process.env.SKAI_CAMPAIGN_WHATSAPP || undefined,
    EMAIL: process.env.SKAI_CAMPAIGN_EMAIL || undefined,
    VOICE: process.env.SKAI_CAMPAIGN_VOICE || undefined,
  },
});

export type SkaiResponse<T> = {
  ok: boolean;
  status: number;
  body: T & { error?: { code?: string; message?: string; request_id?: string } };
};

const call = async <T>(
  config: SkaiConfig,
  method: 'GET' | 'POST',
  path: string,
  body?: unknown,
  idempotencyKey?: string,
): Promise<SkaiResponse<T>> => {
  if (!config.apiKey) {
    return {
      ok: false,
      status: 0,
      body: { error: { code: 'not_configured', message: 'Falta SKAI_API_KEY en la app.' } } as any,
    };
  }
  const response = await fetch(`${config.apiUrl}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      Accept: 'application/json',
      'Accept-Language': 'es',
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const text = await response.text();
  let parsed: any = {};
  try {
    parsed = text ? JSON.parse(text) : {};
  } catch {
    parsed = { error: { code: 'invalid_response', message: text.slice(0, 300) } };
  }
  return { ok: response.ok, status: response.status, body: parsed };
};

export type LaunchRequest = {
  campaignId: string;
  destination: string;
  variables: Record<string, string>;
  reference: string;
};

export type LaunchResult = {
  id: string;
  campaign_id: string;
  channel: string;
  status: string;
  reference?: string;
  replayed?: boolean;
};

// La clave de idempotencia depende de la operación (campaña, destino y
// variables): un reintento idéntico no repite el envío, y si se corrige el
// destino tras un error se lanza como operación nueva sin `idempotency_key_reused`.
export const idempotencyKeyFor = (recordId: string, request: LaunchRequest) => {
  const fingerprint = createHash('sha256')
    .update(
      JSON.stringify([
        request.campaignId,
        request.destination,
        Object.entries(request.variables).sort(([a], [b]) => a.localeCompare(b)),
      ]),
    )
    .digest('hex')
    .slice(0, 16);
  return `twenty-${recordId}-${fingerprint}`;
};

export const launchCampaign = (
  config: SkaiConfig,
  request: LaunchRequest,
  idempotencyKey: string,
) =>
  call<LaunchResult>(
    config,
    'POST',
    `/agents/${config.agentId}/campaigns/${request.campaignId}/launches`,
    {
      destination: request.destination,
      variables: request.variables,
      reference: request.reference,
    },
    idempotencyKey,
  );

export type LaunchStatus = {
  id: string;
  status?: string | null;
  reason?: string | null;
  delivery_status?: string | null;
  delivery_error?: string | null;
  outcome?: string | null;
  bounced_at?: string | null;
  complained_at?: string | null;
};

export const getLaunch = (config: SkaiConfig, campaignId: string, launchId: string) =>
  call<LaunchStatus>(
    config,
    'GET',
    `/agents/${config.agentId}/campaigns/${campaignId}/launches/${launchId}`,
  );

export const listCampaigns = (config: SkaiConfig) =>
  call<{ data: Array<{ id: string; name: string; channel: string; status: string; type: string }> }>(
    config,
    'GET',
    `/agents/${config.agentId}/campaigns?type=on_demand&limit=100`,
  );

// SKAI rechaza con launch_duplicate (409) la misma campaña al mismo destino en ~2 minutos
// e indica en el mensaje cuántos segundos esperar. Devuelve esos segundos, o undefined.
export const duplicateWaitSeconds = (response: SkaiResponse<unknown>) => {
  const error = response.body?.error;
  if (error?.code !== 'launch_duplicate') return undefined;
  const match = /(\d+)\s*segundo/i.exec(error.message ?? '');
  return match ? Number(match[1]) : 120;
};

export const describeSkaiError = (response: SkaiResponse<unknown>) => {
  const error = response.body?.error;
  if (!error) return `HTTP ${response.status}`;
  return `${error.code ?? 'error'}: ${error.message ?? ''}${
    error.request_id ? ` (${error.request_id})` : ''
  }`.trim();
};

export type SkaiCampaign = {
  id: string;
  name?: string;
  channel?: string;
  outcomes?: Array<{ key: string; label: string }>;
};

export const getCampaign = (config: SkaiConfig, campaignId: string) =>
  call<SkaiCampaign>(config, 'GET', `/agents/${config.agentId}/campaigns/${campaignId}`);

export type SkaiMe = {
  id?: string;
  name?: string;
  key_prefix?: string;
  tenant_id?: string;
  scopes?: string[];
};

export const getMe = (config: SkaiConfig) => call<SkaiMe>(config, 'GET', '/me');
