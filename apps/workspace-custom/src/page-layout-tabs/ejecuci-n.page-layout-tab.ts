import {
  definePageLayoutTab,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '1c22a9ff-66ca-432c-93cd-721f0da8755f',
  pageLayoutUniversalIdentifier: '2f576d5d-1e68-5570-81cb-52de3a6efa35',
  title: 'Ejecución',
  position: 12,
  icon: 'IconChecklist',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: 'bb9d085d-aa40-4629-8590-7ab1fad895fe',
      title: 'Hitos de facturación',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: 'd1d0f6ab-9e49-4fda-bd90-8bd812d312f9',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: '87cdc913-3bc8-4619-b51f-49c8ddc94c89',
        fieldDisplayMode: 'TABLE',
        viewId: '3d02ac22-2a56-4928-8593-abec3787b361',
        isUIEditable: true,
      },
    },
    {
      universalIdentifier: 'ffbdaa1a-2bbc-43f4-bec8-ed657c829c11',
      title: 'Asignaciones de personal',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: 'd1d0f6ab-9e49-4fda-bd90-8bd812d312f9',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: 'c41251a2-cfd4-4d9a-bc44-743d2939ec68',
        fieldDisplayMode: 'TABLE',
        viewId: 'dcc974db-7996-4dce-ab51-55ce914d08ca',
        isUIEditable: true,
      },
    },
    {
      universalIdentifier: 'db6b0519-5a7e-4b99-9f9e-1e40922ac892',
      title: 'Proyectos',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: 'd1d0f6ab-9e49-4fda-bd90-8bd812d312f9',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: '3e49604b-ee45-4bd9-bf83-35ab98ee7402',
        fieldDisplayMode: 'TABLE',
        viewId: 'ffd62c16-27f8-4fbb-a293-abfff6857173',
        isUIEditable: true,
      },
    },
    {
      universalIdentifier: 'c18835e8-8cb9-47a9-8572-9ba50af95ce5',
      title: 'Costes de proveedor',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: 'd1d0f6ab-9e49-4fda-bd90-8bd812d312f9',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: '665c6dc8-ab26-4de4-b877-4c64b4a298b4',
        fieldDisplayMode: 'TABLE',
        viewId: '10f95f59-8a0a-4d5e-92b0-717139e56f1f',
        isUIEditable: true,
      },
    },
  ],
});
