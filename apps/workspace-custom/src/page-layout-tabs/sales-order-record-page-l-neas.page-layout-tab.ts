import {
  definePageLayoutTab,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: 'eb966faa-8827-47ff-8013-378f177b2d67',
  pageLayoutUniversalIdentifier: '2f576d5d-1e68-5570-81cb-52de3a6efa35',
  title: 'Líneas',
  position: 11,
  icon: 'IconListDetails',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: 'a03b2aed-9a7b-4617-8212-5596d7226a1b',
      title: 'Líneas de la orden',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: 'd1d0f6ab-9e49-4fda-bd90-8bd812d312f9',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: 'eb1862d6-9770-436a-81c3-de1fb4083188',
        fieldDisplayMode: 'TABLE',
        viewId: 'cc73c133-e40c-4800-a687-ddddb5ca6c03',
      },
    },
  ],
});
