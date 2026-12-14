import {
  definePageLayoutWidget,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutWidget({
  universalIdentifier: '3241600e-6425-45b5-8c2d-d6e4c88573f0',
  pageLayoutTabUniversalIdentifier: '553effdf-552a-5c59-a2e7-a72d019b9927',
  title: 'Historial SKAI · crear desde la pestaña SKAI',
  type: WidgetType.FIELD,
  objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
  position: {
    index: 6,
    layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  },
  configuration: {
    configurationType: 'FIELD',
    fieldMetadataId: 'b3489c3d-9730-475c-8cb5-5f8096b74b85',
    fieldDisplayMode: 'TABLE',
    viewId: 'e3570daf-1965-5bd7-85a4-55cf6a461e6b',
    isUIEditable: true,
  },
});
