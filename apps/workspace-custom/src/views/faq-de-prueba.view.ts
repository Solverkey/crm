import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'b834b925-514e-47f4-9300-7ec702b872fd',
  name: 'FAQ de prueba',
  objectUniversalIdentifier: 'fb31d0ef-b903-48e1-b6fc-5a8f42d71939',
  type: ViewType.TABLE,
  icon: 'IconFlask',
  position: 35,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  anyFieldFilterValue: '',
  fields: [
    {
      universalIdentifier: '1908adf4-9500-4a1b-b5ff-f97d42af07fa',
      fieldMetadataUniversalIdentifier: 'bac6a4b9-a33e-5329-a106-e67d665a4460',
      position: 0,
      isVisible: true,
      size: 425,
    },
    {
      universalIdentifier: '7aa6763c-39d0-42b7-bd0e-397a6c865976',
      fieldMetadataUniversalIdentifier: '90d6bd2d-7bcb-4a80-a000-2f68724c0a3e',
      position: 2,
      isVisible: true,
      size: 425,
    },
    {
      universalIdentifier: '9d820ff6-66ab-4879-9fbe-4c765b7409d2',
      fieldMetadataUniversalIdentifier: '5d2f1fdc-e51f-450f-810d-6b9e99a13d73',
      position: 1.5,
      isVisible: true,
      size: 218,
    },
    {
      universalIdentifier: 'c1301991-c6b8-4196-9a6e-ef303c4ae19a',
      fieldMetadataUniversalIdentifier: 'f7e0870a-4889-401a-b485-43b63a4b3a5d',
      position: 1,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: 'de941569-f07a-442e-b543-d39e672a2236',
      fieldMetadataUniversalIdentifier: '16f1b748-3c21-4d95-a3db-faf8543f2278',
      position: 4,
      isVisible: true,
      size: 160,
    },
  ],
});
