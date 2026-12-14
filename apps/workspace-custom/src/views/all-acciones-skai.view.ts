import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '7b78e2e4-3d85-5d66-b59c-54b84c988e25',
  name: 'All Acciones SKAI',
  objectUniversalIdentifier: 'f984f8b3-683d-4f66-9ad9-90d8a1bc86b8',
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
      universalIdentifier: '1825e1f8-b16c-5dd3-9183-c38dbe5a435a',
      fieldMetadataUniversalIdentifier: '9d9dca9d-ec35-5221-869c-672d9fba4bf4',
      position: 3,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '230d0480-bcec-5855-a5ff-50b270724cc4',
      fieldMetadataUniversalIdentifier: '047e592c-5616-5a96-8eaa-d40868db5c45',
      position: 4,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '270c0865-5abb-5701-8b41-e072bf53669a',
      fieldMetadataUniversalIdentifier: '510dea80-ef3c-5ff2-afe7-7b9ed6ea0f64',
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '3ad17aae-9fba-500a-9cb5-7e783d64b9a1',
      fieldMetadataUniversalIdentifier: 'e08cbbc5-0023-50c4-bb3e-ba80d071d6d9',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'fff890c0-818c-5a43-a560-1e7f91cf173b',
      fieldMetadataUniversalIdentifier: '163f79c4-b28d-54d4-b8a3-2563d1efa67b',
      position: 2,
      isVisible: true,
      size: 180,
    },
  ],
});
