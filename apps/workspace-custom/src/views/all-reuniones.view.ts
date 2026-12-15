import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '5695f258-ad7e-558a-a5e7-3ab2040e2f78',
  name: 'All Reuniones',
  objectUniversalIdentifier: 'cd4788e3-fbcb-4deb-a794-c5ffd8218a96',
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
      universalIdentifier: '42d783c8-3a7f-5110-b653-76bb97b9bdeb',
      fieldMetadataUniversalIdentifier: '3721ae78-9280-591a-8ab3-c6496f34f035',
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '56392d24-0b10-5f38-99b6-20572f2f17bb',
      fieldMetadataUniversalIdentifier: '1aa9caa6-de99-5cb8-81d5-44ca70823d50',
      position: 4,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '89e0ca8a-51de-5d1b-bc1b-df6f1c56ad4a',
      fieldMetadataUniversalIdentifier: '5ea79d4c-8cb2-5852-a1fd-1e0e14bee3d7',
      position: 3,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'c3211d9d-668b-5f6f-a042-cd6850fe2d57',
      fieldMetadataUniversalIdentifier: 'ae505a6f-0828-50b5-817b-4fe1e7949c34',
      position: 2,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'ca586e8f-8e0c-57e4-99c4-950f3a0b0967',
      fieldMetadataUniversalIdentifier: 'c3c0bdef-41a6-5633-9aad-36fd32b8d58e',
      position: 0,
      isVisible: true,
      size: 180,
    },
  ],
});
