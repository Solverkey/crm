// Botón de reloj fijo arriba a la derecha («Cronómetro de horas»).
//
// Twenty no deja que una app pinte nada flotante, así que el aviso de
// «hay un cronómetro en marcha» es el propio botón: en reposo es un reloj
// solo; con algún cronómetro en marcha pasa a reloj con play. Siempre sin
// texto: Twenty coloca a un lado los botones con texto y el botón saltaría de
// sitio. El fondo no se puede destacar: Twenty solo lo hace en sus botones nativos.
// El botón es de todo el espacio de trabajo (Twenty no tiene botones por
// usuario), así que se enciende si corre cualquier cronómetro.

import type { MetadataApiClient } from 'twenty-client-sdk/metadata';

export const CLOCK_LABEL = 'Cronómetro de horas';

export type ClockLook = { icon: string; shortLabel: string | null };

export const IDLE_LOOK: ClockLook = { icon: 'IconClock', shortLabel: null };
export const RUNNING_LOOK: ClockLook = { icon: 'IconClockPlay', shortLabel: null };

export const clockLook = (running: boolean): ClockLook => (running ? RUNNING_LOOK : IDLE_LOOK);

type Item = {
  id: string;
  label?: string | null;
  icon?: string | null;
  shortLabel?: string | null;
  engineComponentKey?: string | null;
};

// Pone el botón como toca. Devuelve si lo ha cambiado. Nunca lanza.
export const syncClockButton = async (api: MetadataApiClient, running: boolean): Promise<boolean> => {
  try {
    const res = await api.query({
      commandMenuItems: { id: true, label: true, icon: true, shortLabel: true, engineComponentKey: true },
    } as any);
    const items = ((res as any)?.commandMenuItems ?? []) as Item[];
    const want = clockLook(running);
    let changed = false;
    for (const item of items) {
      if (item.label !== CLOCK_LABEL || item.engineComponentKey !== 'FRONT_COMPONENT_RENDERER') continue;
      if (item.icon === want.icon && (item.shortLabel ?? null) === want.shortLabel) continue;
      await api.mutation({
        updateCommandMenuItem: {
          __args: { input: { id: item.id, icon: want.icon, shortLabel: want.shortLabel } },
          id: true,
        },
      } as any);
      changed = true;
    }
    return changed;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.warn('No se ha podido actualizar el botón del cronómetro', error);
    return false;
  }
};
