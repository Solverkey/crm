import type { DatabaseEventPayload, ObjectRecordUpdateEvent } from 'twenty-sdk/logic-function';

import { getRecord, relationId, updateRecord } from 'src/lib/twenty';

// Herencia de relaciones «hacia arriba». Cuando un registro tiene vacío alguno
// de estos campos y otro de sus padres sí lo tiene, se copia:
//
//   activo → pedido → presupuesto → oportunidad → cuenta
//   persona → cuenta
//
// Ejemplo: creas un activo desde un pedido de venta y la cuenta se rellena sola;
// creas una sede indicando solo el contacto y hereda la cuenta del contacto.
// Solo rellena campos VACÍOS: nunca sobrescribe lo que alguien eligió.

type Row = Record<string, any>;

const PLURAL: Record<string, string> = {
  company: 'companies',
  person: 'people',
  opportunity: 'opportunities',
  quote: 'quotes',
  salesOrder: 'salesOrders',
  asset: 'assets',
  site: 'sites',
};

// Para rellenar el campo de la izquierda, mira en estos padres (en orden) el
// campo indicado.
const SOURCES: Record<string, Array<[parent: string, field: string]>> = {
  salesOrder: [['asset', 'salesOrder']],
  quote: [
    ['salesOrder', 'quote'],
    ['asset', 'quote'],
  ],
  opportunity: [
    ['salesOrder', 'opportunity'],
    ['quote', 'opportunity'],
  ],
  person: [
    ['salesOrder', 'person'],
    ['quote', 'person'],
    ['opportunity', 'pointOfContact'],
  ],
  company: [
    ['salesOrder', 'company'],
    ['quote', 'company'],
    ['opportunity', 'company'],
    ['asset', 'company'],
    ['site', 'company'],
    ['person', 'company'],
  ],
};

const FILL_ORDER = ['salesOrder', 'quote', 'opportunity', 'person', 'company'];

export const inheritRelations = async (
  namePlural: string,
  event: DatabaseEventPayload<ObjectRecordUpdateEvent<Row>>,
) => {
  if (!/\.(created|updated|upserted)$/.test(event.name)) return { skipped: event.name };
  const record = event.properties.after;
  if (!record?.id) return { skipped: 'sin registro' };

  // Solo los campos que este objeto tiene (la clave `xId` viene en el evento).
  const has = (field: string) => Object.prototype.hasOwnProperty.call(record, `${field}Id`);
  const current: Record<string, string | undefined> = {};
  for (const field of [...FILL_ORDER, 'asset', 'site']) {
    if (has(field)) current[field] = relationId(record, field);
  }

  const targets = FILL_ORDER.filter((field) => has(field) && !current[field]);
  if (targets.length === 0) return { skipped: 'nada que heredar' };
  const anyParent = Object.entries(current).some(([, id]) => !!id);
  if (!anyParent) return { skipped: 'sin padres' };

  const cache = new Map<string, Row | undefined>();
  const load = async (parent: string, id: string) => {
    const key = `${parent}:${id}`;
    if (!cache.has(key)) cache.set(key, await getRecord<Row>(PLURAL[parent], id));
    return cache.get(key);
  };

  const patch: Record<string, string> = {};
  for (const target of targets) {
    for (const [parent, field] of SOURCES[target] ?? []) {
      const parentId = patch[`${parent}Id`] ?? current[parent];
      if (!parentId) continue;
      const parentRecord = await load(parent, parentId);
      const value = relationId(parentRecord, field);
      if (value) {
        patch[`${target}Id`] = value;
        current[target] = value;
        break;
      }
    }
  }

  if (Object.keys(patch).length === 0) return { skipped: 'los padres tampoco lo tienen' };
  await updateRecord(namePlural, record.id, patch);
  return { recordId: record.id, patch };
};
