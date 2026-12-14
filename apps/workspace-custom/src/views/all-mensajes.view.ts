import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '14b6d4e0-bdeb-5e4a-ac48-1d4572f6d28c',
  name: 'All Mensajes',
  objectUniversalIdentifier: '685079e6-cca7-4393-aa70-a20d9cd79610',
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
      universalIdentifier: '3d1c5ff4-012e-5ead-8915-ab9b5c4998a1',
      fieldMetadataUniversalIdentifier: '050ab4d8-8304-5f03-b817-498022255377',
      position: 3,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '429e7c55-df79-58ff-8dad-89a6127f361e',
      fieldMetadataUniversalIdentifier: 'dc01669d-9d0f-59d1-9f1e-a6119b07342f',
      position: 2,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '9e2b51d1-ced2-5e7a-a6b9-b712b5d466e9',
      fieldMetadataUniversalIdentifier: 'd9e79ce7-6796-5777-b061-50815296cf2b',
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'a6f1fabc-95ca-5ed1-af5a-ad5167c089d5',
      fieldMetadataUniversalIdentifier: '5e95f67d-e3b8-59e0-9dee-5cfeb14327bf',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'c7fc16bb-ebf9-5e21-ba94-4f71112e474d',
      fieldMetadataUniversalIdentifier: '39565a28-a619-5dbd-8b34-a0156337d92d',
      position: 4,
      isVisible: true,
      size: 180,
    },
  ],
});
