import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

import { NAV, VIEW } from 'src/constants/ids';

export default defineNavigationMenuItem({
  universalIdentifier: NAV.TIME_ENTRIES,
  name: 'time-entries',
  icon: 'IconClockPlay',
  position: 10,
  type: NavigationMenuItemType.VIEW,
  viewUniversalIdentifier: VIEW.TIME_ENTRIES,
  parentUniversalIdentifier: NAV.FOLDER,
});
