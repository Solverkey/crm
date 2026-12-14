import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

import { NAV, OBJ, VIEW } from 'src/constants/ids';

export default defineNavigationMenuItem({
  universalIdentifier: NAV.FOLLOWUPS,
  name: 'followups',
  icon: 'IconMessages',
  position: 4,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: OBJ.FOLLOWUP,
  parentUniversalIdentifier: NAV.FOLDER,
});
