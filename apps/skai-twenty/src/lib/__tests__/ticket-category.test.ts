import { describe, expect, it } from 'vitest';

import { guessCategory } from 'src/lib/ticket-category';

const CATEGORIES = [
  { id: 'con', name: 'Conectividad', description: 'Internet, fibra, router y WiFi' },
  { id: 'tel', name: 'Telefonía', description: 'Centralita, líneas y móviles' },
  { id: 'm365', name: 'Correo y Microsoft 365' },
  { id: 'seg', name: 'Seguridad' },
  { id: 'pt', name: 'Puesto de trabajo' },
  { id: 'tpv', name: 'TPV y hostelería' },
];

const guess = (input: Parameters<typeof guessCategory>[1]) => guessCategory(CATEGORIES, input)?.id;

describe('guessCategory', () => {
  it('usa el activo afectado', () => {
    expect(guess({ text: 'Fallo en sala de espera, no va', asset: 'wifi pacientes PUNTO DE ACCESO WIFI 7' })).toBe('con');
    expect(guess({ text: 'no funciona', asset: 'Centralita Meetip clínica Centralita' })).toBe('tel');
  });

  it('deduce la categoría del texto', () => {
    expect(guess({ text: 'Las llamadas entrantes se cortan a los 30 segundos' })).toBe('tel');
    expect(guess({ text: 'No puedo conectarme a la VPN desde casa, FortiClient no conecta' })).toBe('seg');
    expect(guess({ text: 'Outlook no sincroniza el correo' })).toBe('m365');
    expect(guess({ text: 'La impresora de cocina no imprime las comandas' })).toBe('tpv');
    expect(guess({ text: 'El portátil no arranca tras la actualización' })).toBe('pt');
  });

  it('respeta la categoría que indique el agente', () => {
    expect(guess({ explicit: 'telefonia', text: 'el wifi no va' })).toBe('tel');
    expect(guess({ explicit: 'Correo', text: 'x' })).toBe('m365');
  });

  it('no inventa si nada encaja', () => {
    expect(guess({ text: 'Quiero hablar con un comercial' })).toBeUndefined();
  });
});
