import {
  definePageLayoutWidget,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutWidget({
  universalIdentifier: '7b46510f-bc0c-4fdc-b25d-f157069884c9',
  pageLayoutTabUniversalIdentifier: '553effdf-552a-5c59-a2e7-a72d019b9927',
  title: 'Actividad',
  type: WidgetType.FIELD,
  objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
  position: {
    index: 2,
    layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  },
  configuration: {
    configurationType: 'FIELD',
    fieldMetadataId: 'ef1fe1b6-a399-4510-aa5a-1ab0ace760ca',
    fieldDisplayMode: 'TABLE',
    isUIEditable: true,
  },
});
