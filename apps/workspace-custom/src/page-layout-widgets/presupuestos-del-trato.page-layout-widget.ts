import {
  definePageLayoutWidget,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutWidget({
  universalIdentifier: '5ffcd193-bc20-4075-a38e-5858268b3890',
  pageLayoutTabUniversalIdentifier: 'cc6a1219-2e0e-5a7c-a6e1-16166370590a',
  title: 'Presupuestos del trato',
  type: WidgetType.FIELD,
  objectUniversalIdentifier: '20202020-9549-49dd-b2b2-883999db8938',
  position: {
    index: 1,
    layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  },
  configuration: {
    configurationType: 'FIELD',
    fieldMetadataId: 'c7465253-30aa-4ef7-8f57-133d471f3fad',
    fieldDisplayMode: 'TABLE',
    viewId: '6719b407-3daa-45e3-81fa-6494f47924d0',
  },
});
