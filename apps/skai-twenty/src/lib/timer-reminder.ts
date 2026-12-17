// Aviso de «cronómetro en marcha» desde el navegador del usuario.
//
// El aviso es el botón de reloj de arriba a la derecha (ver clock-button.ts).
// La automatización del servidor lo cambia al arrancar o parar un cronómetro;
// desde el navegador se vuelve a cuadrar por si acaso (por ejemplo, tras
// desplegar la app, que lo deja en reposo).
//
// Antes el aviso era un acceso a la tarea en los favoritos del menú lateral
// (icono de reloj en rojo): aquí se borran los que queden.

import { MetadataApiClient } from 'twenty-client-sdk/metadata';

import { syncClockButton } from 'src/lib/clock-button';

const OLD_REMINDER_ICON = 'IconClockPlay';
const OLD_REMINDER_COLOR = 'red';

let client: MetadataApiClient | undefined;
const api = () => (client ??= new MetadataApiClient());

type NavItem = { id: string; icon?: string | null; color?: string | null; userWorkspaceId?: string | null };

const clearOldReminders = async (): Promise<void> => {
  const me = await api().query({ currentUser: { currentUserWorkspace: { id: true } } });
  const userWorkspaceId = (me as any)?.currentUser?.currentUserWorkspace?.id;
  if (!userWorkspaceId) return;
  const res = await api().query({
    navigationMenuItems: { id: true, icon: true, color: true, userWorkspaceId: true },
  });
  const items = ((res as any)?.navigationMenuItems ?? []) as NavItem[];
  for (const item of items) {
    if (item.userWorkspaceId === userWorkspaceId && item.icon === OLD_REMINDER_ICON && item.color === OLD_REMINDER_COLOR) {
      await api().mutation({ deleteNavigationMenuItem: { __args: { id: item.id }, id: true } });
    }
  }
};

// running: si hay algún cronómetro en marcha en el espacio de trabajo.
// Nunca lanza: el aviso es un extra.
export const syncTimerIndicator = async (running: boolean): Promise<void> => {
  await syncClockButton(api(), running);
  try {
    await clearOldReminders();
  } catch (error) {
    // eslint-disable-next-line no-console
    console.warn('No se han podido quitar los avisos antiguos del menú', error);
  }
};

type Rest = { get: <T>(path: string, options?: any) => Promise<T> };

// Igual, mirando antes si queda algún cronómetro en marcha.
export const refreshTimerIndicator = async (rest: Rest): Promise<void> => {
  try {
    const res = await rest.get<{ data?: { timeEntries?: unknown[] } }>('/rest/timeEntries', {
      query: { depth: 0, limit: 1, filter: 'isRunning[eq]:true' },
    });
    await syncTimerIndicator((res?.data?.timeEntries ?? []).length > 0);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.warn('No se ha podido comprobar si hay cronómetros en marcha', error);
  }
};
