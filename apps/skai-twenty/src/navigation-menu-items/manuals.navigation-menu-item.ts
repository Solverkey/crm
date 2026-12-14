import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

import { NAV, OBJ, VIEW } from 'src/constants/ids';

export default defineNavigationMenuItem({
  universalIdentifier: NAV.MANUALS,
  name: 'manuals',
  icon: 'IconBook2',
  position: 7,
  type: NavigationMenuItemType.VIEW,
  viewUniversalIdentifier: VIEW.MANUALS,
  parentUniversalIdentifier: NAV.FOLDER,
});
