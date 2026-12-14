import {
  definePageLayoutWidget,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutWidget({
  universalIdentifier: '6e0da13e-a550-4a5b-a6c0-3645694794c1',
  pageLayoutTabUniversalIdentifier: '784dfd68-b9d7-5cc9-8100-95072d89c931',
  title: 'Actividad',
  type: WidgetType.FIELD,
  objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
  position: {
    index: 2,
    layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  },
  configuration: {
    configurationType: 'FIELD',
    fieldMetadataId: '9ecaec88-a75f-47b4-be5b-3f98c9a335af',
    fieldDisplayMode: 'TABLE',
    isUIEditable: true,
  },
});
