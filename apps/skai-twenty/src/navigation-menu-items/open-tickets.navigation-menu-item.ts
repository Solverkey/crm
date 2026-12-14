import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

import { NAV, OBJ, VIEW } from 'src/constants/ids';

export default defineNavigationMenuItem({
  universalIdentifier: NAV.TICKETS,
  name: 'tickets',
  icon: 'IconLifebuoy',
  position: 0,
  type: NavigationMenuItemType.VIEW,
  viewUniversalIdentifier: VIEW.OPEN_TICKETS,
  parentUniversalIdentifier: NAV.FOLDER,
});
