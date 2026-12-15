import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '805e645d-f0f8-5f9a-99a2-6deab20c2b43',
  name: 'All Proyectos',
  objectUniversalIdentifier: 'd50fb14f-8cf1-4c76-8d06-011a07257840',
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
      universalIdentifier: '14ce866f-e7e5-5efe-a6f2-538adb8d4d21',
      fieldMetadataUniversalIdentifier: '9bfbe36b-856f-5f5e-92e7-a9c7c5c59ee6',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '7d9ba7c5-63c4-54ea-9f24-b49207e324ae',
      fieldMetadataUniversalIdentifier: '126069e8-304e-5222-b873-5b4250cc79a3',
      position: 3,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'a60a3307-4b29-5581-9a61-285e9aa43fe8',
      fieldMetadataUniversalIdentifier: 'c1f40834-237b-5b01-8af2-5362bced5650',
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'e32d9823-ef70-5b2a-b1a0-6c2644ae3dfd',
      fieldMetadataUniversalIdentifier: '1f449893-7cd9-53ec-b2f0-03adc0675e39',
      position: 2,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'eb07b969-77f0-5c58-af12-8fd887407730',
      fieldMetadataUniversalIdentifier: '2379bf3b-9cc3-57c7-9f68-c413ee7a8991',
      position: 4,
      isVisible: true,
      size: 180,
    },
  ],
});
