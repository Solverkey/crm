import {
  definePageLayoutTab,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '6c55939e-3943-4f2b-adfb-3d6fad33f91a',
  pageLayoutUniversalIdentifier: 'fa98e1ff-ed63-5ea5-ab9c-cb9d3c97c9f4',
  title: 'Presupuestos',
  position: 11,
  icon: 'IconFileInvoice',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '5ffcd193-bc20-4075-a38e-5858268b3890',
      title: 'Presupuestos del trato',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '20202020-9549-49dd-b2b2-883999db8938',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: 'c7465253-30aa-4ef7-8f57-133d471f3fad',
        fieldDisplayMode: 'TABLE',
        viewId: '6719b407-3daa-45e3-81fa-6494f47924d0',
      },
    },
    {
      universalIdentifier: '150033bd-3c78-4077-b2b5-f929b1c2f2e4',
      title: 'Órdenes de venta',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '20202020-9549-49dd-b2b2-883999db8938',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: 'c0e4a8ff-8233-4af1-b232-68b785d0b202',
        fieldDisplayMode: 'TABLE',
        viewId: 'dfae170f-b094-4e52-920c-94c5721e6a2a',
        isUIEditable: true,
      },
    },
  ],
});
