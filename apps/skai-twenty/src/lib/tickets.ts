// Reglas del helpdesk: prioridad por urgencia × impacto (estilo GLPI/ITIL),
// SLA por prioridad o por categoría, referencias y etiquetas.

export type Urgency = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type Impact = 'LOW' | 'MEDIUM' | 'HIGH';
export type Priority = 'P1' | 'P2' | 'P3' | 'P4';

const MATRIX: Record<Urgency, Record<Impact, Priority>> = {
  LOW: { LOW: 'P4', MEDIUM: 'P4', HIGH: 'P3' },
  MEDIUM: { LOW: 'P4', MEDIUM: 'P3', HIGH: 'P2' },
  HIGH: { LOW: 'P3', MEDIUM: 'P2', HIGH: 'P1' },
  CRITICAL: { LOW: 'P2', MEDIUM: 'P1', HIGH: 'P1' },
};

export const computePriority = (urgency?: string, impact?: string): Priority =>
  MATRIX[(urgency as Urgency) ?? 'MEDIUM']?.[(impact as Impact) ?? 'LOW'] ?? 'P3';

// Horas de respuesta y resolución por prioridad cuando la categoría no fija las suyas.
export const DEFAULT_SLA_HOURS: Record<Priority, { response: number; resolution: number }> = {
  P1: { response: 1, resolution: 4 },
  P2: { response: 4, resolution: 8 },
  P3: { response: 8, resolution: 24 },
  P4: { response: 24, resolution: 72 },
};

// Horas de SLA: las de la prioridad o las de la categoría, la más exigente de
// las dos. Así un P1 nunca tiene más plazo por ser de una categoría con SLA
// largo, y la categoría puede acortar el plazo de los tickets menos urgentes.
export const slaHours = (
  priority: Priority,
  category?: { responseHours?: unknown; resolutionHours?: unknown } | null,
) => {
  const defaults = DEFAULT_SLA_HOURS[priority] ?? DEFAULT_SLA_HOURS.P3;
  const pick = (fromCategory: unknown, fallback: number) => {
    const hours = Number(fromCategory);
    return Number.isFinite(hours) && hours > 0 ? Math.min(hours, fallback) : fallback;
  };
  return {
    response: pick(category?.responseHours, defaults.response),
    resolution: pick(category?.resolutionHours, defaults.resolution),
  };
};

export const OPEN_STATUSES = [
  'NEW',
  'ASSIGNED',
  'IN_PROGRESS',
  'WAITING_CUSTOMER',
  'WAITING_THIRD_PARTY',
] as const;

export const DONE_STATUSES = ['RESOLVED', 'CLOSED', 'CANCELLED'] as const;

export const isOpenStatus = (status?: string) =>
  !!status && (OPEN_STATUSES as readonly string[]).includes(status);

export const STATUS_LABELS: Record<string, string> = {
  NEW: 'recibido, pendiente de asignar',
  ASSIGNED: 'asignado a un técnico',
  IN_PROGRESS: 'en curso',
  WAITING_CUSTOMER: 'esperando una respuesta del cliente',
  WAITING_THIRD_PARTY: 'esperando a un tercero (operador, fabricante…)',
  RESOLVED: 'resuelto, pendiente de confirmar',
  CLOSED: 'cerrado',
  CANCELLED: 'cancelado',
};

export const PRIORITY_LABELS: Record<string, string> = {
  P1: 'crítica',
  P2: 'alta',
  P3: 'media',
  P4: 'baja',
};

export const formatReference = (number: number) =>
  `TCK-${String(number).padStart(6, '0')}`;

// Acepta «TCK-000123», «tck 123», «123»…
export const parseReference = (value: string | undefined | null): number | undefined => {
  const match = (value ?? '').match(/(\d{1,9})/);
  return match ? Number(match[1]) : undefined;
};

export const addHours = (from: Date, hours: number) =>
  new Date(from.getTime() + hours * 3600 * 1000);
