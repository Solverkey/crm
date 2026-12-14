import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '58ab7cd7-9792-5180-b47b-cb61247907f4',
  name: 'All Aprobaciones',
  objectUniversalIdentifier: '72049aed-4a6b-4883-81ed-709d55681545',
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
      universalIdentifier: '34f0e38b-568b-551d-a537-5b1fbcd6d375',
      fieldMetadataUniversalIdentifier: 'b43a68f6-8054-5947-8e86-723492abc549',
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'db1e871a-7f1b-58ed-b8cd-380f0dd5f6ab',
      fieldMetadataUniversalIdentifier: '2de066e0-4799-5189-8c55-780bc4400aef',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'e38d77cc-80b3-5577-a5cf-41028311198e',
      fieldMetadataUniversalIdentifier: '4d3c9687-86b5-524d-9243-e8b39dd243fa',
      position: 4,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'e7383c25-5f59-57d2-b3aa-e4a08a4dd21f',
      fieldMetadataUniversalIdentifier: '95ac8265-f96c-5a16-90dd-a54b69bf353d',
      position: 2,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'f46603f3-821d-5b6d-8db3-aa9b7d948fae',
      fieldMetadataUniversalIdentifier: 'fa03ffd0-2289-5ca9-a08d-771816f7a36f',
      position: 3,
      isVisible: true,
      size: 180,
    },
  ],
});
