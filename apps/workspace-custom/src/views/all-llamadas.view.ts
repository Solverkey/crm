import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '393f9791-be43-560f-a606-8ebf620711da',
  name: 'All Llamadas',
  objectUniversalIdentifier: '22478f00-e7e3-44ce-83fb-cead91c0140f',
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
      universalIdentifier: '08f89c23-f812-56fa-b503-094be50dcbef',
      fieldMetadataUniversalIdentifier: 'f0527bc5-2ab4-5c6d-8e8e-095b12bb850a',
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '18af26ee-1ffe-5d6f-9360-3cf91df899ba',
      fieldMetadataUniversalIdentifier: '0081aeee-ccd9-5602-be8d-8045ff2d3fed',
      position: 4,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'd86541c1-c1e1-53c6-98f6-2645b0943e27',
      fieldMetadataUniversalIdentifier: '6318c529-29a4-5dfc-97df-9e75c3ff8199',
      position: 3,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'f85971c9-c045-50c9-ac1a-8f0cf9ebbb76',
      fieldMetadataUniversalIdentifier: '70ef685d-3bd1-51a1-8f37-a7402cb766cd',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'fde55a72-3678-5b1b-9ef3-6b34628e3279',
      fieldMetadataUniversalIdentifier: '6e41d57f-030f-5131-9403-3276f37f4900',
      position: 2,
      isVisible: true,
      size: 180,
    },
  ],
});
