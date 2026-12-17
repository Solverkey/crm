import { CommandMenuItemAvailabilityType, defineCommandMenuItem } from 'twenty-sdk/define';

import { CMD, FRONT } from 'src/constants/ids';

// Botón de reloj fijo arriba a la derecha en todas las páginas: abre el panel
// lateral con el cronómetro en marcha (contador y Pausar). Sin shortLabel el
// botón fijado se muestra solo con el icono (el label queda como tooltip y en
// el menú de comandos).
export default defineCommandMenuItem({
  universalIdentifier: CMD.RUNNING_TIMERS,
  label: 'Cronómetro de horas',
  icon: 'IconClock',
  isPinned: true,
  availabilityType: CommandMenuItemAvailabilityType.GLOBAL,
  frontComponentUniversalIdentifier: FRONT.RUNNING_TIMERS,
});
