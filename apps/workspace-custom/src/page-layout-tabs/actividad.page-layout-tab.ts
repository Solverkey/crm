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
        isUIEditable: true,
      },
    },
  ],
});
