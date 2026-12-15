import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '84d26f5c-24da-5028-a927-c9f6a2b167ee',
  name: 'All Notes',
  objectUniversalIdentifier: '20202020-0b00-45cd-b6f6-6cd806fc6804',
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
      universalIdentifier: '292bd02c-7208-5819-9d1e-e079aafb3010',
      fieldMetadataUniversalIdentifier: '20202020-faeb-4c76-8ba6-ccbb0b4a965f',
      position: 0,
      isVisible: true,
      size: 210,
    },
    {
      universalIdentifier: '3dccf2a2-fdcd-536d-a827-e8ae0e3e7aeb',
      fieldMetadataUniversalIdentifier: 'bd6e9fe4-133e-591c-bc96-ffee85cf44b9',
      position: 3,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: '4234fab4-b978-592e-bcd0-a8587f756830',
      fieldMetadataUniversalIdentifier: '20202020-a7bb-4d94-be51-8f25181502c8',
      position: 2,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: '4b50e4a9-e0d9-5ab3-8d39-7dcc1829d1d2',
      fieldMetadataUniversalIdentifier: '3cd4e20a-867a-5006-8e83-d889fa0044d2',
      position: 4,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: '6e05b1f1-6722-5b18-9618-3cdcdae62d75',
      fieldMetadataUniversalIdentifier: '20202020-1f25-43fe-8b00-af212fdde823',
      position: 1,
      isVisible: true,
      size: 150,
    },
  ],
});
