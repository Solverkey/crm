import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '15f84628-cf0b-43a7-9b29-deff97367405',
  name: 'Activos generados (Producto)',
  objectUniversalIdentifier: 'a5eeeea6-8a89-49a2-846e-337e9d34f903',
  type: ViewType.TABLE_WIDGET,
  icon: 'IconPackage',
  position: 0,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '0be2fe8a-a0e2-4863-9ec1-68396b144d36',
      fieldMetadataUniversalIdentifier: '6c5b3cde-1b1b-4afd-a063-20452faed0ec',
      position: 4,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '358d8b73-d078-4ca0-ad06-36690c17d69b',
      fieldMetadataUniversalIdentifier: 'abf9644d-4606-423a-a9fb-cfc9f9381bc0',
      position: 2,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: '4baa5a1a-2e83-4fd7-bef6-99933fb7f710',
      fieldMetadataUniversalIdentifier: 'c7c12e75-8c41-501d-940c-96f3cccf1d25',
      position: 0,
      isVisible: true,
      size: 245,
    },
    {
      universalIdentifier: '514f7224-6871-490d-affe-d65a390827ca',
      fieldMetadataUniversalIdentifier: '3648ba29-95d1-47a9-9b51-615374c09ea5',
      position: 5,
      isVisible: true,
      size: 125,
    },
    {
      universalIdentifier: '5d1f307f-b75d-49f2-9473-2e3d4993d73e',
      fieldMetadataUniversalIdentifier: 'd73afb36-f952-441c-97d8-59a0f549981c',
      position: 1,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: '63c9602b-a17d-411f-baf9-3c73d3f7d77b',
      fieldMetadataUniversalIdentifier: 'fa163e7e-8b5d-4ec1-aec7-b608b910909d',
      position: 3,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'fdc53499-d421-4417-9213-a305ea585d1d',
      fieldMetadataUniversalIdentifier: '5108c0e5-76be-49bc-a622-31b924d28fa0',
      position: 6,
      isVisible: true,
      size: 125,
    },
  ],
  filters: [
    {
      universalIdentifier: '7bc244cd-3814-4309-829e-672100fafbc2',
      fieldMetadataUniversalIdentifier: '4cb6dbcb-5e1b-4586-85f2-974d5d64c0d5',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
    },
  ],
});
