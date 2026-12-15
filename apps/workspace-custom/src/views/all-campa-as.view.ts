import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '71c940bf-b376-5ad3-98ce-b367ba3f2d3c',
  name: 'All Campañas',
  objectUniversalIdentifier: 'f1ecbad1-1cc3-48b7-96f2-21f41a11d60f',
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
      universalIdentifier: '12010ae9-296e-53e4-862b-0a72fe93aaca',
      fieldMetadataUniversalIdentifier: '1b38e38d-8270-5974-ab70-7ccfa7d33854',
      position: 2,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '29df5105-4719-5397-8c6a-fea4946fff4b',
      fieldMetadataUniversalIdentifier: 'd990490e-34c8-5ee6-8a5b-47353025bef2',
      position: 3,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '6eeec39d-b4ca-5db9-b482-dc42a1ab4ccb',
      fieldMetadataUniversalIdentifier: 'bc93020a-6295-5756-979f-f9ecb4a2530e',
      position: 4,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'eb01dc02-a5fd-5286-b43b-25ddacb02f8a',
      fieldMetadataUniversalIdentifier: 'a4499f60-f851-5ce6-b452-a711d60b01ec',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'f8d69399-e708-5c6c-bfcb-dbf78e26e916',
      fieldMetadataUniversalIdentifier: '629c8fc9-69b3-59bb-a115-2854afd7f591',
      position: 1,
      isVisible: true,
      size: 180,
    },
  ],
});
