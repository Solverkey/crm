import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '3902b7af-e111-472a-9c92-f63b123b4e6d',
  name: 'Done',
  objectUniversalIdentifier: 'fab0fff8-0c90-4116-9bb0-7dbc07392633',
  type: ViewType.LIST,
  icon: 'IconCircleCheck',
  position: 3,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  presetFilter: 'INBOX_CHANNEL_DONE',
  listPinnedFieldMetadataUniversalIdentifier: 'b3847509-8e98-4038-88de-dd891767d6fc',
  fields: [
    {
      universalIdentifier: '17bc07e2-998c-59a2-b0b6-a53f79742d5d',
      fieldMetadataUniversalIdentifier: '1c16eaef-172b-4778-b14b-f302bc6021e4',
      position: 3,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '40acd93c-4404-52cb-a687-7ae01095f17c',
      fieldMetadataUniversalIdentifier: 'e77858ef-4b01-4a32-b921-8b88b1fd3020',
      position: 4,
      isVisible: false,
      size: 180,
    },
    {
      universalIdentifier: '4df07b89-40c0-5c6d-b1ce-5a8ec6f58cb9',
      fieldMetadataUniversalIdentifier: 'a8019021-2b81-5991-bf86-b1eab8e55500',
      position: 5,
      isVisible: false,
      size: 180,
    },
    {
      universalIdentifier: '5d8e2c9d-41f7-58cf-a7d8-9b8d863562af',
      fieldMetadataUniversalIdentifier: '5c3611a7-7324-472e-9b43-4c7779e5e7cf',
      position: 2,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'b213f6a5-bc36-5e7d-b95a-a4a9fe987787',
      fieldMetadataUniversalIdentifier: '5a3f55ff-a486-4a69-a673-7873deb306bd',
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'bff4f945-4bd2-5647-9035-e71f93c88ef9',
      fieldMetadataUniversalIdentifier: '9283c05e-127c-46ec-82e9-6424a7c0a2f1',
      position: 0,
      isVisible: true,
      size: 180,
    },
  ],
  filters: [
    {
      universalIdentifier: '3b47ec3d-b0f5-459a-bacb-3fe7e7cee84a',
      fieldMetadataUniversalIdentifier: '5a3f55ff-a486-4a69-a673-7873deb306bd',
      operand: ViewFilterOperand.IS,
      value: '["742754af-e764-4032-94d3-9d345c3a0fc9"]',
    },
  ],
});
