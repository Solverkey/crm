import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

import { NAV, VIEW } from 'src/constants/ids';

export default defineNavigationMenuItem({
  universalIdentifier: NAV.SUPPORT_TASKS,
  name: 'support-tasks',
  icon: 'IconCheckbox',
  position: 2,
  type: NavigationMenuItemType.VIEW,
  viewUniversalIdentifier: VIEW.SUPPORT_TASKS,
  parentUniversalIdentifier: NAV.FOLDER,
});
