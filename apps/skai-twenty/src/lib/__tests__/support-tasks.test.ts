import { describe, expect, it } from 'vitest';

import { pickCompleter, taskBody, taskTechnicians, taskTitle } from 'src/lib/support-tasks';

describe('pickCompleter', () => {
  it('prefiere a quien hizo el cambio en Twenty', () => {
    expect(pickCompleter({ actorId: 'a', updatedById: 'b', assigneeId: 'c', technicianIds: ['d'] })).toBe('a');
  });
  it('si el cambio llega por API, usa el asignado', () => {
    expect(pickCompleter({ assigneeId: 'c', technicianIds: ['d', 'e'] })).toBe('c');
  });
  it('con un solo técnico y nadie más, es ese técnico', () => {
    expect(pickCompleter({ technicianIds: ['d'] })).toBe('d');
  });
  it('con varios técnicos y sin más datos no adivina', () => {
    expect(pickCompleter({ technicianIds: ['d', 'e'] })).toBeUndefined();
  });
});

describe('taskTechnicians', () => {
  it('pone primero al asignado del ticket y no repite', () => {
    expect(taskTechnicians(['x', 'y'], 'y')).toEqual(['y', 'x']);
  });
  it('sin asignado, los de la categoría', () => {
    expect(taskTechnicians(['x', 'y'])).toEqual(['x', 'y']);
  });
});

describe('texto de la tarea', () => {
  const ticket = { reference: 'TCK-000012', name: 'No hay tono', priority: 'P2', description: 'Desde esta mañana.' };
  it('título con la referencia', () => {
    expect(taskTitle(ticket)).toBe('TCK-000012 · No hay tono');
    expect(taskTitle(ticket, true)).toBe('Reabierto · TCK-000012 · No hay tono');
  });
  it('cuerpo con cuenta, solicitante y descripción', () => {
    const body = taskBody(ticket, { company: 'Clínica', requester: 'Marta' });
    expect(body).toContain('**Cuenta:** Clínica');
    expect(body).toContain('**Solicitante:** Marta');
    expect(body).toContain('Desde esta mañana.');
    expect(body).not.toContain('**Activo:**');
  });
});
