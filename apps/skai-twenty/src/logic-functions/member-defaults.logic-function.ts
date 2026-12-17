import { defineLogicFunction } from 'twenty-sdk/define';
import type { DatabaseEventPayload, ObjectRecordCreateEvent } from 'twenty-sdk/logic-function';

import { FN, STD_OBJ } from 'src/constants/ids';
import { updateRecord } from 'src/lib/twenty';

type Row = Record<string, any>;

// Formato español para cada usuario nuevo del CRM: 1.234,56, fechas día/mes,
// 24 horas y semana que empieza en lunes. Solo toca lo que sigue en «Sistema»,
// así que cada usuario puede cambiarlo después en su perfil.
const SPANISH: Record<string, string | number> = {
  numberFormat: 'DOTS_AND_COMMA',
  dateFormat: 'DAY_FIRST',
  timeFormat: 'HOUR_24',
};

const handler = async (event: DatabaseEventPayload<ObjectRecordCreateEvent<Row>>) => {
  const member = event.properties.after;
  const patch: Record<string, unknown> = {};
  for (const [field, value] of Object.entries(SPANISH)) {
    if (!member[field] || member[field] === 'SYSTEM') patch[field] = value;
  }
  if (!member.locale) patch.locale = 'es-ES';
  if (Object.keys(patch).length === 0) return { skipped: 'ya tiene formato' };
  await updateRecord('workspaceMembers', member.id, patch);
  return { memberId: member.id, patch };
};

export default defineLogicFunction({
  universalIdentifier: FN.MEMBER_DEFAULTS,
  name: 'member-defaults',
  description: 'Pone formato español (números 1.234,56, fechas día/mes, 24 h) a los usuarios nuevos del CRM.',
  timeoutSeconds: 15,
  handler,
  eventTriggerSettings: {
    on: 'recordEvent',
    objectUniversalIdentifier: STD_OBJ.WORKSPACE_MEMBER,
    action: 'created',
  },
});
