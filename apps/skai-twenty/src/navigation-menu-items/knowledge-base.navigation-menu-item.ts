import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

import { NAV, OBJ, VIEW } from 'src/constants/ids';

export default defineNavigationMenuItem({
  universalIdentifier: NAV.KB,
  name: 'knowledge-base',
  icon: 'IconBook',
  position: 2,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: OBJ.KB_ARTICLE,
  parentUniversalIdentifier: NAV.FOLDER,
});
