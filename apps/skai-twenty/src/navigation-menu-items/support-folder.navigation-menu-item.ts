import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';

import { NAV } from 'src/constants/ids';
import { WORKSPACE_NAV_SECTION_UNIVERSAL_IDENTIFIER } from 'src/constants/workspace-objects';

export default defineNavigationMenuItem({
  universalIdentifier: NAV.FOLDER,
  name: 'Soporte SKAI',
  icon: 'IconHeadset',
  color: 'orange',
  // Dentro de la sección "Workspace", junto a Comercial, Actividad, Operaciones…
  parentUniversalIdentifier: WORKSPACE_NAV_SECTION_UNIVERSAL_IDENTIFIER,
  position: 8,
  type: NavigationMenuItemType.FOLDER,
});
