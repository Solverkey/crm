import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'e56656c5-4b0c-5dea-b588-48abaf4d1c8d',
  name: 'All Grupos empresariales',
  objectUniversalIdentifier: '85260a65-a721-4a86-802a-084cdc045db9',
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
      universalIdentifier: '5f8d5403-8b0e-5aec-8d3d-22b1645e0362',
      fieldMetadataUniversalIdentifier: 'a766be7c-ab04-5e6c-9f18-12382615e895',
      position: 3,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '83c41aad-f9a4-559d-b051-6f8d52022ea4',
      fieldMetadataUniversalIdentifier: '76f6bbb5-b18b-5a37-9c15-547b6c97ed62',
      position: 4,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '9df3b78d-ee8c-5a2d-9290-6b1277de23ae',
      fieldMetadataUniversalIdentifier: '2da2395a-52ee-5bd2-810e-434b5ab3ca7a',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'a23253b3-a9b2-5cb8-8e8c-673aba9ae376',
      fieldMetadataUniversalIdentifier: '0cbc16ae-81b1-526d-bde3-27ba721864e1',
      position: 2,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'd6620427-73b6-51d0-9e02-489af86bad37',
      fieldMetadataUniversalIdentifier: '27f10f86-ea59-5938-87e7-b7cbd1dee28b',
      position: 1,
      isVisible: true,
      size: 180,
    },
  ],
});
