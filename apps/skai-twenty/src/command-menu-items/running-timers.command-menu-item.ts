import { CommandMenuItemAvailabilityType, defineCommandMenuItem } from 'twenty-sdk/define';

import { CMD, FRONT } from 'src/constants/ids';

// Botón «Cronómetro» fijo arriba a la derecha en todas las páginas: abre el
// panel lateral con el cronómetro en marcha (contador y Pausar).
export default defineCommandMenuItem({
  universalIdentifier: CMD.RUNNING_TIMERS,
  label: 'Cronómetro de horas',
  shortLabel: 'Cronómetro',
  isPinned: true,
  availabilityType: CommandMenuItemAvailabilityType.GLOBAL,
  frontComponentUniversalIdentifier: FRONT.RUNNING_TIMERS,
});
