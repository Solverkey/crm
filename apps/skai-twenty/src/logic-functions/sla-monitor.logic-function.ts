import { defineLogicFunction } from 'twenty-sdk/define';

import { FN } from 'src/constants/ids';
import { OPEN_STATUSES } from 'src/lib/tickets';
import { listRecords, updateRecord } from 'src/lib/twenty';

type Row = Record<string, any>;

const slaStatusFor = (ticket: Row, now: number) => {
  const created = new Date(ticket.createdAt).getTime();
  const responseDue = ticket.slaResponseDueAt ? new Date(ticket.slaResponseDueAt).getTime() : undefined;
  const resolutionDue = new Date(ticket.slaResolutionDueAt).getTime();
  if (now > resolutionDue) return 'BREACHED';
  if (!ticket.firstResponseAt && responseDue && now > responseDue) return 'BREACHED';
  const remaining = (resolutionDue - now) / Math.max(resolutionDue - created, 1);
  return remaining < 0.25 ? 'AT_RISK' : 'ON_TIME';
};

// Cada 10 minutos recalcula el semáforo de SLA de los tickets abiertos.
const handler = async () => {
  const now = Date.now();
  let changed = 0;
  // Los más urgentes primero; 200 por pasada (la siguiente pasada sigue).
  const tickets = await listRecords<Row>('tickets', {
    filter: `and(status[in]:${JSON.stringify(OPEN_STATUSES)},slaResolutionDueAt[is]:NOT_NULL)`,
    order_by: 'slaResolutionDueAt[AscNullsLast]',
    limit: 200,
  });
  for (const ticket of tickets) {
    const slaStatus = slaStatusFor(ticket, now);
    if (slaStatus !== ticket.slaStatus) {
      await updateRecord('tickets', ticket.id, { slaStatus });
      changed += 1;
    }
  }
  const checked = tickets.length;
  return { checked, changed };
};

export default defineLogicFunction({
  universalIdentifier: FN.SLA_CRON,
  name: 'sla-monitor',
  description: 'Recalcula el estado de SLA (en plazo, en riesgo, incumplido) de los tickets abiertos.',
  timeoutSeconds: 120,
  handler,
  cronTriggerSettings: { pattern: '*/10 * * * *' },
});
