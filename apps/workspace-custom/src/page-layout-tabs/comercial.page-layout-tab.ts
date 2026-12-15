import {
  definePageLayoutTab,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '07ef6dbd-85d3-4017-9b52-74a282dd01d1',
  pageLayoutUniversalIdentifier: '7a2d6196-8520-591f-8b48-98cd3c9c5b8d',
  title: 'Comercial',
  position: 11,
  icon: 'IconTargetArrow',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '7b46510f-bc0c-4fdc-b25d-f157069884c9',
      title: 'Actividad',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
      position: {
        index: 1,
        layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      },
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: 'ef1fe1b6-a399-4510-aa5a-1ab0ace760ca',
        fieldDisplayMode: 'TABLE',
        isUIEditable: true,
      },
    },
  ],
});
