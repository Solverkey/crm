import {
  definePageLayoutTab,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '23ad38ff-0c0a-4f77-b15d-3cffbfba4d24',
  pageLayoutUniversalIdentifier: '4223fadb-97f1-5c61-ba41-401ba8641eb5',
  title: 'Actividad',
  position: 11,
  icon: 'IconActivity',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '6e0da13e-a550-4a5b-a6c0-3645694794c1',
      title: 'Actividad',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: '9ecaec88-a75f-47b4-be5b-3f98c9a335af',
        fieldDisplayMode: 'TABLE',
        viewId: 'a1a44522-ed75-42a6-bb42-4c0f0fb1b430',
        isUIEditable: true,
      },
    },
    {
      universalIdentifier: '00c56c0d-5a92-4747-b491-6f5540d66c45',
      title: 'Llamadas',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: 'bd58ee0e-d283-46cf-973c-5d80352981fe',
        fieldDisplayMode: 'TABLE',
        viewId: '96bb8df6-f918-40f6-99fb-ee7c2c981118',
        isUIEditable: true,
      },
    },
    {
      universalIdentifier: 'ad876555-ad3c-440b-b60e-f55632431f2b',
      title: 'Órdenes de venta',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: '7b6d61ce-9b08-4c04-bf6f-d336c9afb4f5',
        fieldDisplayMode: 'TABLE',
        viewId: 'c07a7cb0-0104-4dff-8220-c602f07e1207',
        isUIEditable: true,
      },
    },
  ],
});
