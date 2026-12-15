import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

import { NAV, OBJ, VIEW } from 'src/constants/ids';

export default defineNavigationMenuItem({
  universalIdentifier: NAV.KANBAN,
  name: 'tickets-board',
  icon: 'IconLayoutKanban',
  position: 1,
  type: NavigationMenuItemType.VIEW,
  viewUniversalIdentifier: VIEW.TICKETS_KANBAN,
  parentUniversalIdentifier: NAV.FOLDER,
});
