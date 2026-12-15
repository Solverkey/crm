import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '964abd48-0ac7-53ba-866a-47aa666fe070',
  name: 'All DDIs',
  objectUniversalIdentifier: '53ebe48a-c424-4dad-9ec4-86fd54c4d656',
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
      universalIdentifier: '43fdbf47-68a0-54d1-afd1-556d3c6a1507',
      fieldMetadataUniversalIdentifier: '6e44293c-f18e-5b36-9ad7-d1473e0909d4',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '6911a891-5492-53ad-bd29-b859b8342672',
      fieldMetadataUniversalIdentifier: 'c1c80f37-a522-5a2d-abc8-f4122769e0f6',
      position: 4,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '85a29320-400b-5e80-9618-6b9cc76204d3',
      fieldMetadataUniversalIdentifier: '50d69b59-9337-57be-b804-ade25ef0024b',
      position: 3,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'a76efd34-b608-56f3-94fb-13af4ec31f89',
      fieldMetadataUniversalIdentifier: 'a4bb1300-41f6-55a7-affa-c5448e069110',
      position: 2,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'cf939acb-0a3b-53d3-aa8b-d0a26d134eec',
      fieldMetadataUniversalIdentifier: '0f6471fe-a779-5f0d-ad8b-1e8065acad00',
      position: 1,
      isVisible: true,
      size: 180,
    },
  ],
});
