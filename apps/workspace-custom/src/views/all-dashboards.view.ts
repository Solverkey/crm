import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '0e489446-d0fd-5f1a-bb58-3971ca8c8e4f',
  name: 'All Dashboards',
  objectUniversalIdentifier: '20202020-3840-4b6d-9425-0c5188b05ca8',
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
      universalIdentifier: '09132dcc-50e9-5ec7-b8e5-215eb3cec824',
      fieldMetadataUniversalIdentifier: '4eff9439-378b-5d76-8125-02f3b853de39',
      position: 1,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: '25447e6a-bba7-5a41-b801-d3f336bbffbc',
      fieldMetadataUniversalIdentifier: '20202020-20ee-4091-95dc-44b57eda3a89',
      position: 0,
      isVisible: true,
      size: 200,
    },
    {
      universalIdentifier: '5bdc0130-71b7-5ac9-aeb0-54a696ecfa94',
      fieldMetadataUniversalIdentifier: '78bc7f2f-9060-571d-a690-de20ac22622b',
      position: 2,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: '79c297a3-bac9-55f1-a8d4-ed6e62318b3d',
      fieldMetadataUniversalIdentifier: 'b99e4d99-8da2-5695-ad10-1d694b81459d',
      position: 3,
      isVisible: true,
      size: 150,
    },
  ],
});
