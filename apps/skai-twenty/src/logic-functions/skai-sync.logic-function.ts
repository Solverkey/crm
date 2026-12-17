import { defineLogicFunction } from 'twenty-sdk/define';

import { FN } from 'src/constants/ids';
import { getCampaign, getLaunch, skaiConfig, type LaunchStatus } from 'src/lib/skai';
import { postNotice } from 'src/lib/skai-channel';
import { listRecords, updateRecord } from 'src/lib/twenty';

type Row = Record<string, any>;

const FAILED_VALUES = ['failed', 'rejected', 'error', 'undelivered', 'bounced', 'cancelled', 'expired'];
const DELIVERED_VALUES = ['delivered', 'read', 'opened', 'answered', 'completed'];

const nextStatus = (launch: LaunchStatus, current: string) => {
  const status = (launch.status ?? '').toLowerCase();
  const delivery = (launch.delivery_status ?? '').toLowerCase();
  if (FAILED_VALUES.includes(status) || FAILED_VALUES.includes(delivery) || launch.bounced_at) {
    return 'FAILED';
  }
  if (launch.outcome) return 'COMPLETED';
  if (DELIVERED_VALUES.includes(delivery) || status === 'completed') return 'DELIVERED';
  return current;
};

// Cada 5 minutos consulta en SKAI cómo van los lanzamientos de la última semana.
const handler = async () => {
  const config = skaiConfig();
  if (!config.apiKey || !config.agentId) return { skipped: 'SKAI sin configurar' };

  const since = new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString();
  const messages = await listRecords<Row>('skaiMessages', {
    filter: `and(status[in]:["DISPATCHED","DELIVERED"],launchId[is]:NOT_NULL,dispatchedAt[gte]:"${since}")`,
    order_by: 'lastSyncAt[AscNullsFirst]',
    limit: 60,
  });

  // Etiqueta de cada resultado («ok» → «Enterado»), por campaña.
  const outcomeLabels = new Map<string, Map<string, string>>();
  const outcomeLabel = async (campaignId: string, key: string) => {
    if (!outcomeLabels.has(campaignId)) {
      const res = await getCampaign(config, campaignId);
      outcomeLabels.set(
        campaignId,
        new Map((res.ok ? res.body.outcomes ?? [] : []).map((o) => [o.key, o.label] as [string, string])),
      );
    }
    return outcomeLabels.get(campaignId)?.get(key) ?? key;
  };

  let updated = 0;
  let notices = 0;
  for (const message of messages) {
    if (!message.launchId || !message.campaignId) continue;
    const response = await getLaunch(config, message.campaignId, message.launchId);
    const now = new Date().toISOString();
    if (!response.ok) {
      await updateRecord('skaiMessages', message.id, { lastSyncAt: now });
      continue;
    }
    const launch = response.body;
    const status = nextStatus(launch, message.status);
    const reason = [launch.reason, launch.delivery_error].filter(Boolean).join(' · ');
    await updateRecord('skaiMessages', message.id, {
      lastSyncAt: now,
      skaiStatus: launch.status ?? '',
      deliveryStatus: launch.delivery_status ?? '',
      outcome: launch.outcome ?? '',
      ...(status !== message.status ? { status } : {}),
      ...(status === 'FAILED' && reason ? { errorMessage: reason } : {}),
    });
    updated += 1;

    // En la conversación del contacto: si no se entregó y cómo acabó.
    if (status === 'FAILED' && message.status !== 'FAILED') {
      const text = `⚠️ No se ha entregado${reason ? `: ${reason}` : '.'}`;
      if (await postNotice(message, 'failed', text)) notices += 1;
    }
    if (launch.outcome && launch.outcome !== message.outcome) {
      const text = `Resultado de la conversación: ${await outcomeLabel(message.campaignId, launch.outcome)}`;
      if (await postNotice(message, 'outcome', text)) notices += 1;
    }
  }
  return { checked: messages.length, updated, notices };
};

export default defineLogicFunction({
  universalIdentifier: FN.SKAI_SYNC,
  name: 'skai-sync',
  description: 'Sincroniza con SKAI el estado, la entrega y el resultado de las comunicaciones enviadas.',
  timeoutSeconds: 120,
  handler,
  cronTriggerSettings: { pattern: '*/5 * * * *' },
});
