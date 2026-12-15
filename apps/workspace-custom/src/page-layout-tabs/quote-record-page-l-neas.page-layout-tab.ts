import {
  definePageLayoutTab,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '5d90cc71-16dc-4a64-9d71-e550b3b3c35a',
  pageLayoutUniversalIdentifier: '6232b68d-a5c4-50c7-90d9-47ef4970cdba',
  title: 'Líneas',
  position: 11,
  icon: 'IconListDetails',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '8f7ee158-ddf5-45f6-b18e-e48ad857bf9f',
      title: 'Líneas del presupuesto',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '1956efb6-0e83-4f4e-9081-deb7ac8b0699',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: '57ad068a-c761-465c-99b5-2731b69b2b4e',
        fieldDisplayMode: 'TABLE',
        viewId: '9500365d-2b0b-4c71-9833-e16cf86922ae',
      },
    },
    {
      universalIdentifier: '390e4ac2-93cd-4bfc-8f44-d3895b7b58ef',
      title: 'Condiciones',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '1956efb6-0e83-4f4e-9081-deb7ac8b0699',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: '59faa0b8-3175-4705-93ed-04d1adf1b79b',
        fieldDisplayMode: 'TABLE',
        viewId: '046c8bb6-7d09-43bd-98de-da959d8d3cfc',
      },
    },
    {
      universalIdentifier: 'ae5f982a-bf89-4390-b03e-05e32f5019f5',
      title: 'Órdenes de venta',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '1956efb6-0e83-4f4e-9081-deb7ac8b0699',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: '7e11aa8c-4584-40cf-8814-0ad5684d5dee',
        fieldDisplayMode: 'TABLE',
        viewId: 'df9b0e91-3f74-4f69-b4a2-8e7e2ff7d16b',
        isUIEditable: true,
      },
    },
  ],
});
