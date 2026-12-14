import {
  defineNavigationMenuItem,
  NavigationMenuItemType,
} from 'twenty-sdk/define';

export default defineNavigationMenuItem({
  universalIdentifier: '83ab313d-f455-479e-9a3e-38d4ee9c7a21',
  type: NavigationMenuItemType.LINK,
  position: 3,
  name: 'Campañas SKAI',
  icon: 'IconSpeakerphone',
  color: 'purple',
  link: 'https://app.holasoyskai.com/campaigns',
  parentUniversalIdentifier: 'f613e5d0-8924-4ce2-bdbd-547e558e81d1',
});
