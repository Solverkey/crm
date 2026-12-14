import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

import { NAV, OBJ, VIEW } from 'src/constants/ids';

export default defineNavigationMenuItem({
  universalIdentifier: NAV.FOLDER,
  name: 'Soporte SKAI',
  icon: 'IconHeadset',
  color: 'orange',
  position: 0,
  type: NavigationMenuItemType.FOLDER,
});
