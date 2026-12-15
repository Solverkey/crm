import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '54790837-026a-5b72-bb79-fd07a72e7abb',
  name: 'All Comisiones',
  objectUniversalIdentifier: '245b4920-1df3-4602-a51f-24c856a4c228',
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
      universalIdentifier: '467654a3-9449-5f20-b335-7d0922eb3d5c',
      fieldMetadataUniversalIdentifier: '1a73703f-cafb-5ac5-8f9e-734ad60cf298',
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '8377f3fd-8f94-5be0-82ae-67dc69b00f44',
      fieldMetadataUniversalIdentifier: 'f6ec3c5a-ec95-5233-826a-fedb23dde1f9',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'a49e47a9-7826-5c68-b424-d1e37aa7bfc9',
      fieldMetadataUniversalIdentifier: '8f394d6b-8096-56fa-8e6d-2331221bbdf2',
      position: 2,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'b90f03bb-2032-5389-97b9-1e4771ea76d0',
      fieldMetadataUniversalIdentifier: 'a2be9fc2-6710-5a1a-93bc-56562e48dd17',
      position: 3,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'f1019c2f-87e3-5db8-815c-41c1aabfc17f',
      fieldMetadataUniversalIdentifier: 'f48fca2f-6d25-5201-a039-dd3fa356d30d',
      position: 4,
      isVisible: true,
      size: 180,
    },
  ],
});
