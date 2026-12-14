import {
  definePageLayoutWidget,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutWidget({
  universalIdentifier: 'a03b2aed-9a7b-4617-8212-5596d7226a1b',
  pageLayoutTabUniversalIdentifier: '73381a85-b846-5b8e-87db-ab8bfefb0047',
  title: 'Líneas de la orden',
  type: WidgetType.FIELD,
  objectUniversalIdentifier: 'd1d0f6ab-9e49-4fda-bd90-8bd812d312f9',
  position: {
    index: 0,
    layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  },
  configuration: {
    configurationType: 'FIELD',
    fieldMetadataId: 'eb1862d6-9770-436a-81c3-de1fb4083188',
    fieldDisplayMode: 'TABLE',
    viewId: '4a8cf64e-3fa4-58b1-864e-487d30c72147',
    isUIEditable: true,
  },
});
