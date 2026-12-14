import {
  definePageLayoutWidget,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutWidget({
  universalIdentifier: '8f7ee158-ddf5-45f6-b18e-e48ad857bf9f',
  pageLayoutTabUniversalIdentifier: '45085919-d8da-5af8-aa00-80d8abd86ece',
  title: 'Líneas del presupuesto',
  type: WidgetType.FIELD,
  objectUniversalIdentifier: '1956efb6-0e83-4f4e-9081-deb7ac8b0699',
  position: {
    index: 0,
    layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  },
  configuration: {
    configurationType: 'FIELD',
    fieldMetadataId: '57ad068a-c761-465c-99b5-2731b69b2b4e',
    fieldDisplayMode: 'TABLE',
    viewId: '523f0760-0b98-5cde-b877-e005c9e1f2b2',
    isUIEditable: true,
  },
});
