import {
  definePageLayoutTab,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: 'ffdef3c9-c7b4-4478-a437-cff88f9cd20a',
  pageLayoutUniversalIdentifier: '8ced559c-c721-5467-bba9-af6abd005225',
  title: 'Uso',
  position: 11,
  icon: 'IconChartDots',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: '2ec7bb3b-ba25-436d-b5db-a59486df2efe',
      title: 'Activos generados',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '9bc91799-fcff-40fc-94c0-7fd97269d680',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: '7543f3e7-3cdf-4843-ab66-1baa88bfe939',
        fieldDisplayMode: 'TABLE',
        viewId: '15f84628-cf0b-43a7-9b29-deff97367405',
        isUIEditable: true,
      },
    },
    {
      universalIdentifier: '45b08452-6825-4d9f-90f0-0b3a4652cf06',
      title: 'Manuales y artículos',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '9bc91799-fcff-40fc-94c0-7fd97269d680',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: '3c051f72-afae-489b-91b4-93f02feb464d',
        fieldDisplayMode: 'TABLE',
        viewId: '16b5b076-f278-4991-8ce2-59b79b31dd49',
        isUIEditable: true,
      },
    },
    {
      universalIdentifier: '2ed5089e-275f-4202-94c0-ae6089babea3',
      title: 'Líneas de presupuesto',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '9bc91799-fcff-40fc-94c0-7fd97269d680',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: '9e2d7021-087c-4830-b08e-57d78bcb2531',
        fieldDisplayMode: 'TABLE',
        viewId: '2ca47ab9-e4df-490e-a879-d3018a0e77ad',
        isUIEditable: true,
      },
    },
    {
      universalIdentifier: '9507aceb-05ca-47d2-a9ca-1d4074c2d69e',
      title: 'Líneas de orden',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '9bc91799-fcff-40fc-94c0-7fd97269d680',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: '7f969f87-f08e-42ca-99bd-d0163845ed9a',
        fieldDisplayMode: 'TABLE',
        viewId: 'a757b37b-af9d-4f3a-b917-15936c99da53',
        isUIEditable: true,
      },
    },
  ],
});
