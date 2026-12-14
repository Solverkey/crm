import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

import { NAV, OBJ, VIEW } from 'src/constants/ids';

export default defineNavigationMenuItem({
  universalIdentifier: NAV.MESSAGES,
  name: 'skai-messages',
  icon: 'IconSend',
  position: 3,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: OBJ.SKAI_MESSAGE,
  parentUniversalIdentifier: NAV.FOLDER,
});
