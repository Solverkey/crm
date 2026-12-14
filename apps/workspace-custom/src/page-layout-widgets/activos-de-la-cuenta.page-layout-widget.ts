import {
  definePageLayoutWidget,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutWidget({
  universalIdentifier: 'f7ca21c3-1d25-4f67-a3b2-db6c84b95067',
  pageLayoutTabUniversalIdentifier: '553effdf-552a-5c59-a2e7-a72d019b9927',
  title: 'Activos de la cuenta',
  type: WidgetType.FIELD,
  objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
  position: {
    index: 3,
    layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  },
  configuration: {
    configurationType: 'FIELD',
    fieldMetadataId: '396be4fb-bb44-4602-8e1e-399b80b8062b',
    fieldDisplayMode: 'TABLE',
    viewId: '505d95db-6e57-5b36-8de9-f778a5348e7d',
    isUIEditable: true,
  },
});
