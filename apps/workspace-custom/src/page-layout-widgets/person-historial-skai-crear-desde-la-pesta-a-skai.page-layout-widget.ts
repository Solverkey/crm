import {
  definePageLayoutWidget,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutWidget({
  universalIdentifier: 'f2000110-e885-40cf-a121-b69385e3a82d',
  pageLayoutTabUniversalIdentifier: '784dfd68-b9d7-5cc9-8100-95072d89c931',
  title: 'Historial SKAI · crear desde la pestaña SKAI',
  type: WidgetType.FIELD,
  objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
  position: {
    index: 6,
    layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  },
  configuration: {
    configurationType: 'FIELD',
    fieldMetadataId: '81407511-7019-4206-914e-bd2f70a3c977',
    fieldDisplayMode: 'TABLE',
    viewId: 'e3570daf-1965-5bd7-85a4-55cf6a461e6b',
    isUIEditable: true,
  },
});
