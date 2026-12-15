import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

import { NAV, VIEW } from 'src/constants/ids';

export default defineNavigationMenuItem({
  universalIdentifier: NAV.IDENTITY_VERIFICATIONS,
  name: 'identity-verifications',
  icon: 'IconShieldCheck',
  position: 9,
  type: NavigationMenuItemType.VIEW,
  viewUniversalIdentifier: VIEW.IDENTITY_VERIFICATIONS,
  parentUniversalIdentifier: NAV.FOLDER,
});
