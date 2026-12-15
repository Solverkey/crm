import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

import { NAV, OBJ, VIEW } from 'src/constants/ids';

export default defineNavigationMenuItem({
  universalIdentifier: NAV.CATEGORIES,
  name: 'categories',
  icon: 'IconTags',
  position: 5,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: OBJ.CATEGORY,
  parentUniversalIdentifier: NAV.FOLDER,
});
