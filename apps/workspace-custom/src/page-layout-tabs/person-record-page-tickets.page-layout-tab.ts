import {
  definePageLayoutTab,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '45153adb-62de-4b5c-a098-3c8c8fb2e447',
  pageLayoutUniversalIdentifier: '4223fadb-97f1-5c61-ba41-401ba8641eb5',
  title: 'Tickets',
  position: 15,
  icon: 'IconTicket',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: 'e02fae44-4256-4062-a07e-803455dadad5',
      title: 'Tickets',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: '1003fcef-18ae-474a-9cd7-33c6117a43be',
        fieldDisplayMode: 'TABLE',
        viewId: 'fe3a9b02-4bce-44cf-9947-3a8d25ecfe63',
        isUIEditable: true,
      },
    },
  ],
});
