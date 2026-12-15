import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '10f95f59-8a0a-4d5e-92b0-717139e56f1f',
  name: 'Costes de proveedor (Orden de venta)',
  objectUniversalIdentifier: '7aa9248d-9ca5-4c39-a4df-4cb7ae94b7b3',
  type: ViewType.TABLE_WIDGET,
  icon: 'IconCoin',
  position: 0,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '17897639-97f5-4259-a39f-f637167d53df',
      fieldMetadataUniversalIdentifier: '312db91f-d475-4ae9-8c88-a693f125554d',
      position: 5,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: '32f64b29-9eaf-42b5-b487-7dfc5f763b0e',
      fieldMetadataUniversalIdentifier: 'dd6e4091-4315-4362-ab3e-458ea2e7277a',
      position: 1,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '521a6ba0-0b1c-436c-8c5f-64f8a1052be1',
      fieldMetadataUniversalIdentifier: 'b5db6767-11e5-5d4b-9b0c-1175bd6accda',
      position: 0,
      isVisible: true,
      size: 245,
    },
    {
      universalIdentifier: '5d17d003-13f5-4dc6-98af-465bfaf528ec',
      fieldMetadataUniversalIdentifier: '3319d8ef-0c83-4971-aace-82afe76bf404',
      position: 2,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '679f6cb7-9c75-4896-9de0-d490fb5c2d42',
      fieldMetadataUniversalIdentifier: '6e6aaa3c-0f99-4d69-b59e-5753eadb0d53',
      position: 4,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: '6bcbca6c-4e48-4f99-84f7-0e78e7d92d66',
      fieldMetadataUniversalIdentifier: 'ed514c28-e14d-49ad-8f80-0215a94956d2',
      position: 3,
      isVisible: true,
      size: 155,
    },
  ],
  filters: [
    {
      universalIdentifier: 'cc3e220f-e066-4965-8fcf-a6281bf837e4',
      fieldMetadataUniversalIdentifier: '3a4aece8-9487-4b35-a24a-6e53f5887bac',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
    },
  ],
});
