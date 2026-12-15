import {
  definePageLayoutTab,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: 'd0ca02fc-4e39-4942-b4af-c6104010ac4a',
  pageLayoutUniversalIdentifier: '7a2d6196-8520-591f-8b48-98cd3c9c5b8d',
  title: 'Activos',
  position: 12,
  icon: 'IconDevices',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: 'f7ca21c3-1d25-4f67-a3b2-db6c84b95067',
      title: 'Activos de la cuenta',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: '396be4fb-bb44-4602-8e1e-399b80b8062b',
        fieldDisplayMode: 'TABLE',
        viewId: '8bdb4654-0802-44f5-a6e2-a9abaaf30bf4',
      },
    },
  ],
});
