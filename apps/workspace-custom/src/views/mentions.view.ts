import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '0cd06ec0-3ce2-49b2-a7b7-2446f7253f87',
  name: 'Mentions',
  objectUniversalIdentifier: 'fab0fff8-0c90-4116-9bb0-7dbc07392633',
  type: ViewType.LIST,
  icon: 'IconAt',
  position: 1,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  presetFilter: 'INBOX_MENTIONS',
  listPinnedFieldMetadataUniversalIdentifier: 'b3847509-8e98-4038-88de-dd891767d6fc',
  fields: [
    {
      universalIdentifier: '6f7ea183-fefa-5168-9c6e-27c7f9b1b8d4',
      fieldMetadataUniversalIdentifier: '5a3f55ff-a486-4a69-a673-7873deb306bd',
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '77cbd39d-58a0-51f3-b8b7-3d1166614b67',
      fieldMetadataUniversalIdentifier: 'e77858ef-4b01-4a32-b921-8b88b1fd3020',
      position: 4,
      isVisible: false,
      size: 180,
    },
    {
      universalIdentifier: '83b31d13-9734-5d00-bfc3-359fa7fb39c7',
      fieldMetadataUniversalIdentifier: '5c3611a7-7324-472e-9b43-4c7779e5e7cf',
      position: 2,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '869ed8d7-dde2-5f0f-983f-4cbdefb03c26',
      fieldMetadataUniversalIdentifier: '9283c05e-127c-46ec-82e9-6424a7c0a2f1',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '9c699835-1e71-5a78-a22f-c9431de79d97',
      fieldMetadataUniversalIdentifier: 'a8019021-2b81-5991-bf86-b1eab8e55500',
      position: 5,
      isVisible: false,
      size: 180,
    },
    {
      universalIdentifier: 'b66d587d-7cc7-5004-a46c-b8430b3e6dc9',
      fieldMetadataUniversalIdentifier: '1c16eaef-172b-4778-b14b-f302bc6021e4',
      position: 3,
      isVisible: true,
      size: 180,
    },
  ],
  filters: [
    {
      universalIdentifier: '09b7f24c-17ac-42f8-9fc3-fed2653d82b5',
      fieldMetadataUniversalIdentifier: '5a3f55ff-a486-4a69-a673-7873deb306bd',
      operand: ViewFilterOperand.IS,
      value: '["742754af-e764-4032-94d3-9d345c3a0fc9"]',
    },
  ],
});
