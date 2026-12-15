import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '708e3718-9bc9-43ad-949a-036b5646a58b',
  name: 'Dirección · Colaboraciones',
  objectUniversalIdentifier: 'af386135-d7bc-452d-bdec-eda393f189d6',
  type: ViewType.TABLE,
  icon: 'IconTable',
  position: 22,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '1173dd65-5629-4ba8-8700-9891eef5749e',
      fieldMetadataUniversalIdentifier: 'c204dcaa-12ef-4b13-ac01-46ff110dc42a',
      position: 1,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: '194f5aab-e7cb-4124-b232-5bc441fad861',
      fieldMetadataUniversalIdentifier: '782bf189-37f3-4bac-9bf9-1e7954190b26',
      position: 4,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: '46c205ad-5418-4171-87dc-1ab8da9dada1',
      fieldMetadataUniversalIdentifier: '66dcb7af-76a5-46e0-9f81-6ddca127b661',
      position: 3,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: '6b335559-cf0a-4679-a8fc-e412c2681013',
      fieldMetadataUniversalIdentifier: '03e8ec4b-da07-5ec5-9a29-b008c722f893',
      position: 0,
      isVisible: true,
      size: 240,
    },
    {
      universalIdentifier: 'b7a4ec41-5c33-4633-ad62-2a6b814d7fb7',
      fieldMetadataUniversalIdentifier: '5255ccf1-efbf-4462-a16e-304190ded50c',
      position: 5,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: 'fc822b53-abc8-43cf-92be-beeb9d2a788a',
      fieldMetadataUniversalIdentifier: '9e7b0af5-f49d-4402-b91f-c2570367b553',
      position: 2,
      isVisible: true,
      size: 165,
    },
  ],
});
