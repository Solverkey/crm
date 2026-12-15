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
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: 'ef1fe1b6-a399-4510-aa5a-1ab0ace760ca',
        fieldDisplayMode: 'TABLE',
        viewId: '8c85e830-9799-4e68-baf8-24fafa3ab3cf',
        isUIEditable: true,
      },
    },
    {
      universalIdentifier: 'a96479fa-d7ac-413d-83d9-d8d988b676e2',
      title: 'Órdenes de venta',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: '03d76d1c-5855-4005-985d-016b31d9c5b7',
        fieldDisplayMode: 'TABLE',
        viewId: 'd3310c08-76e1-4ae3-9835-d27488279343',
        isUIEditable: true,
      },
    },
    {
      universalIdentifier: '806876db-aa84-4865-8484-1c63f253c5b0',
      title: 'Llamadas',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: 'ab53ff9f-eaad-4910-b3c3-e809048c14fa',
        fieldDisplayMode: 'TABLE',
        viewId: '5d60e5cd-8086-4b28-8c0b-5a83d07b502c',
        isUIEditable: true,
      },
    },
  ],
});
