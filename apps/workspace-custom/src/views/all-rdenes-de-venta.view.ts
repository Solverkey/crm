import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'c4084cb7-2389-54ef-9e48-9d1ecc1a57ab',
  name: 'All Órdenes de venta',
  objectUniversalIdentifier: 'd1d0f6ab-9e49-4fda-bd90-8bd812d312f9',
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
      universalIdentifier: '3c5a0798-7fd3-54d8-9d5c-4dd086627396',
      fieldMetadataUniversalIdentifier: '513e80d6-5415-5347-95d3-5815ce3b49a3',
      position: 40,
      isVisible: false,
      size: 140,
    },
    {
      universalIdentifier: '75b564f6-bd55-5813-8665-5161afbb904a',
      fieldMetadataUniversalIdentifier: '38dc8c5b-272e-50ed-8434-5edd53f54b50',
      position: 40,
      isVisible: false,
      size: 140,
    },
    {
      universalIdentifier: '7e41e40f-842b-5a26-a2a9-78d86a9c5e8d',
      fieldMetadataUniversalIdentifier: '24a34652-0a38-5a7d-a14b-78a1400928f2',
      position: 0,
      isVisible: true,
      size: 240,
    },
    {
      universalIdentifier: '9a275455-1d95-5408-8fc4-a029477cb0c9',
      fieldMetadataUniversalIdentifier: '24f98cda-ce89-5ad9-a83a-3128d497631c',
      position: 40,
      isVisible: false,
      size: 140,
    },
    {
      universalIdentifier: 'b34ae6e5-9c6e-519a-a32f-a07949ac8dd0',
      fieldMetadataUniversalIdentifier: '4c80acaa-c079-5b57-8c6e-fb2389c805e0',
      position: 40,
      isVisible: false,
      size: 140,
    },
  ],
});
