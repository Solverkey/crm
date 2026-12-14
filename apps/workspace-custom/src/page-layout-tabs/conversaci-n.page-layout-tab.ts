import {
  definePageLayoutTab,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: 'ec1e548b-c4ca-420e-a76c-e4c733744f52',
  pageLayoutUniversalIdentifier: 'b679d142-bff8-5025-a473-ffff639831f4',
  title: 'Conversación',
  position: 15,
  icon: 'IconMessages',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '90bac2db-88cd-4bee-a466-5e9cc31428ed',
      title: 'Conversación',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '054ca417-babd-4928-a424-db29d73ed093',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: '33576c72-b9fc-4c4b-b12d-a9ef4d5a5d16',
        fieldDisplayMode: 'TABLE',
        viewId: 'b87b15c7-db64-48e5-ab47-624c1c3e3093',
        isUIEditable: true,
      },
    },
  ],
});
