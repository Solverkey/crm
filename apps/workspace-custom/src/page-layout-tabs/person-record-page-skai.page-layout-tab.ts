import {
  definePageLayoutTab,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '880358ac-b1d2-4c30-9ad0-1a610a5e64e6',
  pageLayoutUniversalIdentifier: '4223fadb-97f1-5c61-ba41-401ba8641eb5',
  title: 'SKAI',
  position: 17,
  icon: 'IconSend',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '7b6b7c88-9106-4450-bc30-e492dd6abafc',
      title: 'Preparar acción SKAI',
      type: WidgetType.FRONT_COMPONENT,
      objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
      heightBehavior: 'TAB_VIEWPORT',
      configuration: {
        configurationType: 'FRONT_COMPONENT',
        frontComponentUniversalIdentifier: 'd4198e05-a992-4842-87bf-5bf40e93600e',
      },
    },
  ],
});
