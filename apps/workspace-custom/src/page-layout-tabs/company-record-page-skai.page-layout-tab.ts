import {
  definePageLayoutTab,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: 'bc840c1f-218d-4714-9c9d-eff068f61081',
  pageLayoutUniversalIdentifier: '7a2d6196-8520-591f-8b48-98cd3c9c5b8d',
  title: 'SKAI',
  position: 17,
  icon: 'IconSend',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '3567aa25-4306-4bdd-b5ee-dc9b26ea142f',
      title: 'Preparar acción SKAI',
      type: WidgetType.FRONT_COMPONENT,
      objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
      heightBehavior: 'TAB_VIEWPORT',
      configuration: {
        configurationType: 'FRONT_COMPONENT',
        frontComponentUniversalIdentifier: 'd4198e05-a992-4842-87bf-5bf40e93600e',
      },
    },
  ],
});
