import { defineLogicFunction } from 'twenty-sdk/define';
import type { InputJsonSchema, LogicFunctionExecutionContext } from 'twenty-sdk/logic-function';

import { FN } from 'src/constants/ids';
import { entryMinutes, formatMinutes } from 'src/lib/time-format';
import { isUuid, resolveTechnician } from 'src/lib/time-tools';
import { errorMessage, listRecords, updateRecord } from 'src/lib/twenty';

type Args = { technician?: string; taskId?: string };

const handler = async (args: Args = {}, context?: LogicFunctionExecutionContext) => {
  try {
    if (args.taskId && !isUuid(args.taskId)) return { error: 'taskId no es un id válido.' };
    const tech = await resolveTechnician(args.technician, context?.workspaceMemberId ?? null);
    if (!tech.id) return { error: tech.error };
    const running = await listRecords<Record<string, any>>('timeEntries', {
      filter: `and(technicianId[eq]:${tech.id},isRunning[eq]:true${args.taskId ? `,taskId[eq]:${args.taskId}` : ''})`,
      limit: 20,
    });
    if (running.length === 0) return { ok: true, message: 'No había ningún cronómetro en marcha.', stopped: [] };

    const endedAt = new Date().toISOString();
    const now = Date.parse(endedAt);
    const stopped = [];
    for (const e of running) {
      await updateRecord('timeEntries', e.id, { endedAt });
      const minutes = Math.round(entryMinutes({ startedAt: e.startedAt, endedAt: null }, now));
      stopped.push({ entryId: e.id, concept: e.name, taskId: e.taskId ?? null, minutes });
    }
    return {
      ok: true,
      message: stopped.map((s) => `Parado «${s.concept}»: ${formatMinutes(s.minutes)}.`).join(' '),
      stopped,
    };
  } catch (error) {
    return { error: errorMessage(error) };
  }
};

const inputSchema: InputJsonSchema = {
  type: 'object',
  properties: {
    technician: { type: 'string', description: 'Técnico (nombre, email o id). Por defecto, quien llama.' },
    taskId: { type: 'string', description: 'Parar solo el cronómetro de esta tarea. Por defecto, todos los del técnico.' },
  },
};

export default defineLogicFunction({
  universalIdentifier: FN.TOOL_STOP_TIMER,
  name: 'stop_timer',
  description: 'Para (pausa) el cronómetro de horas en marcha de un técnico y deja imputado el tiempo.',
  timeoutSeconds: 30,
  handler,
  toolTriggerSettings: { inputSchema },
});
