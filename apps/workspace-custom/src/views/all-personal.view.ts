import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '53f75553-6fd1-5273-9877-77de5a984e92',
  name: 'All Personal',
  objectUniversalIdentifier: '7acb468c-3222-4935-8240-b7edaeacbfd2',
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
      universalIdentifier: '2a951b14-dc84-5c6d-aab2-18e59b685848',
      fieldMetadataUniversalIdentifier: '6c3606dc-cf57-5b32-8756-45c44efee548',
      position: 2,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '56309099-9f3c-584c-8b42-e87b065f1219',
      fieldMetadataUniversalIdentifier: '94e93fba-4a14-52fd-a890-e847c45ec2af',
      position: 4,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '76f8528b-1458-5dd5-81b2-20c24614c202',
      fieldMetadataUniversalIdentifier: 'a6dcc130-62b4-5e72-a1b6-e1a3d3f83abc',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '9690cdfe-f3fc-53ae-ac37-285c7d5d1d56',
      fieldMetadataUniversalIdentifier: '5d77bb4c-27f1-533a-81a0-356e196a07a2',
      position: 3,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'c2aee749-33e2-5a44-866a-c3c2e1097a8f',
      fieldMetadataUniversalIdentifier: '19d9a070-0dfb-520e-b5a1-ed235294dc23',
      position: 1,
      isVisible: true,
      size: 180,
    },
  ],
});
