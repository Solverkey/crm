import { defineLogicFunction } from 'twenty-sdk/define';
import type { InputJsonSchema, LogicFunctionExecutionContext } from 'twenty-sdk/logic-function';

import { FN } from 'src/constants/ids';
import { resolveTask, resolveTechnician, taskSummary } from 'src/lib/time-tools';
import { createRecord, errorMessage, listRecords } from 'src/lib/twenty';

type Args = { taskId?: string; ticket?: string; concept?: string; technician?: string };

const handler = async (args: Args = {}, context?: LogicFunctionExecutionContext) => {
  try {
    const { task, error } = await resolveTask(args);
    if (!task) return { error };
    const tech = await resolveTechnician(args.technician, context?.workspaceMemberId ?? null);
    if (!tech.id) return { error: tech.error };

    const running = await listRecords<Record<string, any>>('timeEntries', {
      filter: `and(technicianId[eq]:${tech.id},isRunning[eq]:true)`,
      limit: 20,
    });
    const already = running.find((e) => e.taskId === task.id);
    if (already) {
      return {
        ok: true,
        message: `Ya había un cronómetro en marcha en esta tarea desde ${already.startedAt}.`,
        entryId: already.id,
        task: taskSummary(task),
      };
    }

    const entry = await createRecord<Record<string, any>>('timeEntries', {
      name: String(args.concept?.trim() || task.title || 'Trabajo').slice(0, 200),
      startedAt: new Date().toISOString(),
      source: 'TIMER',
      taskId: task.id,
      technicianId: tech.id,
    });
    return {
      ok: true,
      message: `Cronómetro iniciado en «${task.title ?? 'la tarea'}».`,
      entryId: entry?.id,
      task: taskSummary(task),
      stoppedOthers: running.length,
      note: running.length
        ? 'Se paran solos los otros cronómetros que el técnico tenía en marcha.'
        : undefined,
    };
  } catch (error) {
    return { error: errorMessage(error) };
  }
};

const inputSchema: InputJsonSchema = {
  type: 'object',
  properties: {
    taskId: { type: 'string', description: 'Id de la tarea. O usa ticket.' },
    ticket: { type: 'string', description: 'Referencia del ticket (TCK-000004 o 4): usa su tarea de resolución abierta.' },
    concept: { type: 'string', description: 'Qué se va a hacer. Por defecto, el título de la tarea.' },
    technician: { type: 'string', description: 'Técnico (nombre, email o id). Por defecto, quien llama.' },
  },
};

export default defineLogicFunction({
  universalIdentifier: FN.TOOL_START_TIMER,
  name: 'start_timer',
  description:
    'Inicia el cronómetro de horas de un técnico en una tarea (o en la tarea de un ticket). Para cualquier otro cronómetro suyo en marcha.',
  timeoutSeconds: 30,
  handler,
  toolTriggerSettings: { inputSchema },
});
