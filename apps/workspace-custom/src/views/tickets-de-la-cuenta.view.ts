import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewSortDirection,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '6e71cc49-89a1-418b-83ab-8847646bdc23',
  name: 'Tickets de la cuenta',
  objectUniversalIdentifier: '054ca417-babd-4928-a424-db29d73ed093',
  type: ViewType.TABLE_WIDGET,
  icon: 'IconTicket',
  position: 40,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '28ab89fb-517b-4cd3-a863-75fb680bc9d4',
      fieldMetadataUniversalIdentifier: 'fc002eac-cc11-45c6-a015-b786e88a33b9',
      position: 2,
      isVisible: true,
      size: 116,
    },
    {
      universalIdentifier: '4a2b0bec-e771-4d78-a736-358a68f06b13',
      fieldMetadataUniversalIdentifier: 'b0e02913-fb6f-4e5f-b655-a472a87d6260',
      position: 5,
      isVisible: true,
      size: 190,
    },
    {
      universalIdentifier: '55ae3d75-364b-4137-8f59-cab203ec346c',
      fieldMetadataUniversalIdentifier: '48993fc5-04b2-48eb-b67a-c791cf1a1d1c',
      position: 1,
      isVisible: true,
      size: 135,
    },
    {
      universalIdentifier: '7a08e58c-30a0-454c-a030-3b54e69183e4',
      fieldMetadataUniversalIdentifier: 'f54ee4e5-2833-5d97-a803-a0f38fdba243',
      position: 0,
      isVisible: true,
      size: 420,
    },
    {
      universalIdentifier: '7a40fdfc-9671-4856-8a2a-ea418cd6ff9b',
      fieldMetadataUniversalIdentifier: 'f5d46522-c66b-44a8-ae74-69131e8c1013',
      position: 6,
      isVisible: true,
      size: 132,
    },
    {
      universalIdentifier: '965f7eca-31ad-44c0-87cd-59a896dcc791',
      fieldMetadataUniversalIdentifier: '1dd0a253-f3be-4b58-b5b7-67c415fc7e99',
      position: 4,
      isVisible: true,
      size: 170,
    },
    {
      universalIdentifier: '972321fe-368f-4c65-84f2-4d6e8e3f102b',
      fieldMetadataUniversalIdentifier: '16b0f0eb-5ef2-44d5-a28a-82dbfd3b31a2',
      position: 7,
      isVisible: true,
      size: 175,
    },
    {
      universalIdentifier: 'e2501388-00d9-4357-8822-eab4c04c0f0b',
      fieldMetadataUniversalIdentifier: 'e4507a11-caf5-58a2-bbe7-e3b7ff68c996',
      position: 3,
      isVisible: true,
      size: 164,
    },
  ],
  filters: [
    {
      universalIdentifier: '519dff8b-5822-43a6-812b-ccda736c382c',
      fieldMetadataUniversalIdentifier: 'b9892fd0-eef3-4870-8920-c40965768a05',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds":[],"isCurrentRecordSelected":true}',
    },
  ],
  sorts: [
    {
      universalIdentifier: 'aad06d08-fdb8-4812-8166-73ca2d66313b',
      fieldMetadataUniversalIdentifier: 'e4507a11-caf5-58a2-bbe7-e3b7ff68c996',
      direction: ViewSortDirection.DESC,
    },
  ],
});
