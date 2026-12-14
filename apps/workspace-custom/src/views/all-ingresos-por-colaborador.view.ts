import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '260d3c76-81ad-5bf6-bc6d-79bd5a692d95',
  name: 'All Ingresos por colaborador',
  objectUniversalIdentifier: 'af386135-d7bc-452d-bdec-eda393f189d6',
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
      universalIdentifier: '4977e67e-0f75-5638-8d73-0ae9080ad2cd',
      fieldMetadataUniversalIdentifier: 'b98a958f-9856-5651-8ee7-198a3264b88f',
      position: 2,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '5cf8f69f-0e50-512c-9990-87e358ac711a',
      fieldMetadataUniversalIdentifier: 'bd43ff54-7150-5722-a32f-79e638afe966',
      position: 3,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'c4c8c16e-ddc9-5c09-b708-87a43b28f674',
      fieldMetadataUniversalIdentifier: '03e8ec4b-da07-5ec5-9a29-b008c722f893',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'db214c90-9509-5955-969e-e2789f1ce7ec',
      fieldMetadataUniversalIdentifier: 'c6d9d5a9-3a6b-51f5-90a6-a9d3f1a91d9d',
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'fbc2ea27-f08d-55a0-bd81-2b8f4c81583b',
      fieldMetadataUniversalIdentifier: 'e3ad596a-be6f-549b-8158-826e16c82160',
      position: 4,
      isVisible: true,
      size: 180,
    },
  ],
});
