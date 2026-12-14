import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'df36b14c-0415-57dd-b8d7-cbf801d77571',
  name: 'All Catálogo',
  objectUniversalIdentifier: '9bc91799-fcff-40fc-94c0-7fd97269d680',
  type: ViewType.TABLE,
  icon: 'IconTable',
  position: 1,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '6ccacd00-468c-59d8-ac09-c8d09e2d6dac',
      fieldMetadataUniversalIdentifier: '1b69a03f-540a-51f9-9add-47e1c3f499f6',
      position: 31,
      isVisible: false,
      size: 140,
    },
    {
      universalIdentifier: '828ebe5a-f141-5abe-81ee-a99c9d665702',
      fieldMetadataUniversalIdentifier: '7608a269-a430-5076-8869-03c19e0a42aa',
      position: 0,
      isVisible: true,
      size: 240,
    },
    {
      universalIdentifier: 'a9f03eb0-d5e6-5fb0-8c75-03a2d5687897',
      fieldMetadataUniversalIdentifier: 'b43bbbcc-6168-5f4a-9018-e3edbecef56e',
      position: 30,
      isVisible: false,
      size: 140,
    },
    {
      universalIdentifier: 'df0a8b30-c85c-5652-9d99-57e0f72e843b',
      fieldMetadataUniversalIdentifier: '9a3b4c23-8806-550f-a761-37f3daec07c3',
      position: 32,
      isVisible: false,
      size: 140,
    },
    {
      universalIdentifier: 'e4847a93-da11-51a1-80c0-55750bfba0df',
      fieldMetadataUniversalIdentifier: '97af5420-7a6e-541a-ab90-f790d7b46133',
      position: 33,
      isVisible: false,
      size: 140,
    },
  ],
});
