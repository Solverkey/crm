import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

import { NAV, PAGE } from 'src/constants/ids';

export default defineNavigationMenuItem({
  universalIdentifier: NAV.TIME_REPORT,
  name: 'Informe de horas',
  icon: 'IconChartBar',
  position: 11,
  type: NavigationMenuItemType.PAGE_LAYOUT,
  pageLayoutUniversalIdentifier: PAGE.TIME_REPORT,
  parentUniversalIdentifier: NAV.FOLDER,
});
