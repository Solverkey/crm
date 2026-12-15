import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

import { NAV, OBJ, VIEW } from 'src/constants/ids';

export default defineNavigationMenuItem({
  universalIdentifier: NAV.KNOWN_ISSUES,
  name: 'known-issues',
  icon: 'IconAlertTriangle',
  position: 8,
  type: NavigationMenuItemType.VIEW,
  viewUniversalIdentifier: VIEW.KNOWN_ISSUES,
  parentUniversalIdentifier: NAV.FOLDER,
});
