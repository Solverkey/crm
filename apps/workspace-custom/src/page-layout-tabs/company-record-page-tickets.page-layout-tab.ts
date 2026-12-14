import {
  definePageLayoutTab,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '355a122e-d63e-4b27-8ab2-5c92e6ae929f',
  pageLayoutUniversalIdentifier: '7a2d6196-8520-591f-8b48-98cd3c9c5b8d',
  title: 'Tickets',
  position: 15,
  icon: 'IconTicket',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: 'f08a5bf4-5318-4d88-b608-4e977e794e58',
      title: 'Tickets',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: 'a6a88dff-52d4-4891-b779-a88eee2875bd',
        fieldDisplayMode: 'TABLE',
        viewId: '6e71cc49-89a1-418b-83ab-8847646bdc23',
        isUIEditable: true,
      },
    },
  ],
});
