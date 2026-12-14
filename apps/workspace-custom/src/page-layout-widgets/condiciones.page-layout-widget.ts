import {
  definePageLayoutWidget,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutWidget({
  universalIdentifier: '390e4ac2-93cd-4bfc-8f44-d3895b7b58ef',
  pageLayoutTabUniversalIdentifier: '45085919-d8da-5af8-aa00-80d8abd86ece',
  title: 'Condiciones',
  type: WidgetType.FIELD,
  objectUniversalIdentifier: '1956efb6-0e83-4f4e-9081-deb7ac8b0699',
  position: {
    index: 2,
    layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  },
  configuration: {
    configurationType: 'FIELD',
    fieldMetadataId: '59faa0b8-3175-4705-93ed-04d1adf1b79b',
    fieldDisplayMode: 'TABLE',
    viewId: '8b2c88bc-dfdc-5132-b7c7-20826d14e2cc',
    isUIEditable: true,
  },
});
