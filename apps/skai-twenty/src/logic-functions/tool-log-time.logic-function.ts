import { defineLogicFunction } from 'twenty-sdk/define';
import type { InputJsonSchema, LogicFunctionExecutionContext } from 'twenty-sdk/logic-function';

import { FN } from 'src/constants/ids';
import { formatMinutes, todayIn, zonedToIso } from 'src/lib/time-format';
import { minutesToHours } from 'src/lib/time-entries';
import { resolveTask, resolveTechnician, taskSummary } from 'src/lib/time-tools';
import { createRecord, errorMessage } from 'src/lib/twenty';

type Args = {
  taskId?: string;
  ticket?: string;
  hours?: number;
  minutes?: number;
  date?: string;
  startTime?: string;
  concept?: string;
  technician?: string;
};

const handler = async (args: Args = {}, context?: LogicFunctionExecutionContext) => {
  try {
    const total = Math.round((Number(args.hours) || 0) * 60 + (Number(args.minutes) || 0));
    if (total <= 0) return { error: 'Indica hours y/o minutes (más de 0).' };
    if (total > 24 * 60) return { error: 'Una imputación no puede pasar de 24 horas: pártela en varias.' };

    const { task, error } = await resolveTask(args);
    if (!task) return { error };
    const tech = await resolveTechnician(args.technician, context?.workspaceMemberId ?? null);
    if (!tech.id) return { error: tech.error };

    const date = args.date?.trim() || todayIn();
    const startedAt = zonedToIso(date, args.startTime?.trim() || '09:00');
    if (!startedAt) return { error: 'date va en AAAA-MM-DD y startTime en HH:MM.' };

    const entry = await createRecord<Record<string, any>>('timeEntries', {
      name: String(args.concept?.trim() || task.title || 'Trabajo').slice(0, 200),
      startedAt,
      endedAt: new Date(Date.parse(startedAt) + total * 60_000).toISOString(),
      minutes: total,
      source: 'MANUAL',
      taskId: task.id,
      technicianId: tech.id,
    });
    return {
      ok: true,
      message: `Imputado ${formatMinutes(total)} el ${date} en «${task.title ?? 'la tarea'}».`,
      entryId: entry?.id,
      minutes: total,
      hours: minutesToHours(total),
      task: taskSummary(task),
      technicianId: tech.id,
      note: 'La app rellena ticket y empresa y suma las horas de la tarea y del ticket en unos segundos.',
    };
  } catch (error) {
    return { error: errorMessage(error) };
  }
};

const inputSchema: InputJsonSchema = {
  type: 'object',
  properties: {
    taskId: { type: 'string', description: 'Id de la tarea (búscala con search_records). O usa ticket.' },
    ticket: { type: 'string', description: 'Referencia del ticket (TCK-000004 o 4): imputa en su tarea de resolución abierta.' },
    hours: { type: 'number', description: 'Horas (admite decimales: 1.5).' },
    minutes: { type: 'number', description: 'Minutos (se suman a hours).' },
    date: { type: 'string', description: 'Día del trabajo, AAAA-MM-DD (hora de Madrid). Por defecto, hoy.' },
    startTime: { type: 'string', description: 'Hora de inicio HH:MM. Por defecto, 09:00.' },
    concept: { type: 'string', description: 'Qué se hizo. Por defecto, el título de la tarea.' },
    technician: { type: 'string', description: 'Técnico (nombre, email o id). Por defecto, quien llama.' },
  },
};

export default defineLogicFunction({
  universalIdentifier: FN.TOOL_LOG_TIME,
  name: 'log_time',
  description:
    'Imputa a mano horas de trabajo en una tarea (o en la tarea de resolución de un ticket): duración, día, hora de inicio, concepto y técnico.',
  timeoutSeconds: 30,
  handler,
  toolTriggerSettings: { inputSchema },
});
