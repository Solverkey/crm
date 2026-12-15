import {
  definePageLayoutTab,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

export default definePageLayoutTab({
  universalIdentifier: '7e35fbc3-5293-426b-a4d6-1d35213cf922',
  pageLayoutUniversalIdentifier: 'a05f0550-20ea-521f-8dbf-14057a7acf45',
  title: 'Miembros',
  position: 11,
  icon: 'IconBuildingCommunity',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: 'f054c603-f9d2-4b91-af7f-67be041c5df2',
      title: 'Cuentas del grupo',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '85260a65-a721-4a86-802a-084cdc045db9',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: '19039a3f-cf8c-45cb-b3c2-80fcd471f1b8',
        fieldDisplayMode: 'TABLE',
        viewId: 'e1a1df17-1de1-4056-bd70-da9508890934',
        isUIEditable: true,
      },
    },
    {
      universalIdentifier: 'fc5e559d-f389-4ae0-a1a5-d8bdc8f8e687',
      title: 'Contactos del grupo',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '85260a65-a721-4a86-802a-084cdc045db9',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: '2bb9c19a-2e0f-4d36-adeb-447a8a61b7e4',
        fieldDisplayMode: 'TABLE',
        viewId: '63da7ed7-f03b-4a11-afc4-c54c9688c5e8',
        isUIEditable: true,
      },
    },
    {
      universalIdentifier: 'a16c0746-5bff-47a0-810e-6aa34b335039',
      title: 'Sedes del grupo',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: '85260a65-a721-4a86-802a-084cdc045db9',
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: '8b37649e-86a0-4605-8ba0-2fe6ea557dbd',
        fieldDisplayMode: 'TABLE',
        viewId: '6012c4f1-b130-4e87-889a-956228ed4c28',
        isUIEditable: true,
      },
    },
  ],
});
