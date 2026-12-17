// Aviso de «cronómetro en marcha» en el menú lateral del usuario.
//
// Twenty no deja que una app pinte nada flotante sobre todas las páginas, así
// que mientras corre un cronómetro se añade a los favoritos del usuario un
// acceso a la tarea (icono de reloj, en rojo) y se quita al pausarlo. Lo hace el
// navegador del propio usuario: una app no puede tocar el menú de otra persona.

import { MetadataApiClient } from 'twenty-client-sdk/metadata';

export const REMINDER_ICON = 'IconClockPlay';
const REMINDER_COLOR = 'red';

type NavItem = {
  id: string;
  type?: string;
  icon?: string | null;
  color?: string | null;
  userWorkspaceId?: string | null;
  targetRecordId?: string | null;
};

export type RunningTimer = {
  taskId: string;
  taskTitle?: string | null;
  // Id de los metadatos del objeto Tarea (necesario para un acceso de tipo registro).
  taskObjectMetadataId?: string | null;
};

let client: MetadataApiClient | undefined;
const api = () => (client ??= new MetadataApiClient());

const myUserWorkspaceId = async (): Promise<string | undefined> => {
  const res = await api().query({ currentUser: { currentUserWorkspace: { id: true } } });
  return (res as any)?.currentUser?.currentUserWorkspace?.id ?? undefined;
};

const myReminders = async (userWorkspaceId: string): Promise<NavItem[]> => {
  const res = await api().query({
    navigationMenuItems: {
      id: true,
      type: true,
      icon: true,
      color: true,
      userWorkspaceId: true,
      targetRecordId: true,
    },
  });
  const items = ((res as any)?.navigationMenuItems ?? []) as NavItem[];
  return items.filter(
    (i) => i.userWorkspaceId === userWorkspaceId && i.icon === REMINDER_ICON && i.color === REMINDER_COLOR,
  );
};

// Deja el menú del usuario igual que su cronómetro: un acceso si hay uno en
// marcha (a esa tarea) y ninguno si no. Nunca lanza: el aviso es un extra.
export const syncTimerReminder = async (running?: RunningTimer): Promise<void> => {
  try {
    const userWorkspaceId = await myUserWorkspaceId();
    if (!userWorkspaceId) return;
    const current = await myReminders(userWorkspaceId);
    const keep = running ? current.find((i) => i.targetRecordId === running.taskId) : undefined;

    for (const item of current) {
      if (item.id !== keep?.id) {
        await api().mutation({ deleteNavigationMenuItem: { __args: { id: item.id }, id: true } });
      }
    }
    if (running && !keep && running.taskObjectMetadataId) {
      await api().mutation({
        createNavigationMenuItem: {
          __args: {
            input: {
              type: 'RECORD' as any,
              userWorkspaceId,
              targetRecordId: running.taskId,
              targetObjectMetadataId: running.taskObjectMetadataId,
              name: `⏱ En marcha: ${running.taskTitle ?? 'tarea'}`.slice(0, 120),
              icon: REMINDER_ICON,
              color: REMINDER_COLOR,
              position: -1,
            },
          },
          id: true,
        },
      });
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.warn('No se ha podido actualizar el aviso del cronómetro en el menú', error);
  }
};

// Id de metadatos de la Tarea, para cuando el componente no está en una ficha de tarea.
export const taskObjectMetadataId = async (): Promise<string | undefined> => {
  try {
    const res = await api().query({
      objects: {
        __args: { filter: {}, paging: { first: 1000 } },
        edges: { node: { id: true, nameSingular: true } },
      },
    } as any);
    const edges = ((res as any)?.objects?.edges ?? []) as { node: { id: string; nameSingular: string } }[];
    return edges.find((e) => e.node.nameSingular === 'task')?.node.id;
  } catch {
    return undefined;
  }
};
