import {
  definePageLayoutWidget,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutWidget({
  universalIdentifier: 'dcceb655-d166-4d5f-8079-d1cd0c7370c4',
  pageLayoutTabUniversalIdentifier: '45085919-d8da-5af8-aa00-80d8abd86ece',
  title: 'Acciones SKAI',
  type: WidgetType.FIELD,
  objectUniversalIdentifier: '1956efb6-0e83-4f4e-9081-deb7ac8b0699',
  position: {
    index: 3,
    layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  },
  configuration: {
    configurationType: 'FIELD',
    fieldMetadataId: 'b85c30bc-c1d6-4885-a8cf-0f60932c8196',
    fieldDisplayMode: 'TABLE',
    viewId: 'e3570daf-1965-5bd7-85a4-55cf6a461e6b',
    isUIEditable: true,
  },
});
