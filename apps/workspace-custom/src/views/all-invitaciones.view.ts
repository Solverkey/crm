import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '053d9311-e014-5aee-98d7-797bd044802f',
  name: 'All Invitaciones',
  objectUniversalIdentifier: '28e6b8b7-7dcd-4b51-b582-df716180b58d',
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
      universalIdentifier: '1e9c175b-6752-571a-8d4c-ef95c7993b83',
      fieldMetadataUniversalIdentifier: 'e12cb4de-54c9-5cd6-8add-f5a3b0d8f362',
      position: 4,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '4d766143-add2-5fdf-b5e7-b8bb9a9a3fb4',
      fieldMetadataUniversalIdentifier: '7e99233d-c13c-5d14-8bbd-615bcd84a6f3',
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '81e56944-7fd9-5934-a78c-e5b4f722de67',
      fieldMetadataUniversalIdentifier: '38af00ab-6e26-5e1e-bc4b-6553d8f0df58',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'abb563c5-bca5-5800-be93-d4cf81b8de34',
      fieldMetadataUniversalIdentifier: 'e7f19909-93b0-5006-8b8f-4077d82e258f',
      position: 3,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'e32ca308-97cb-5fb3-a88e-008279197c56',
      fieldMetadataUniversalIdentifier: '74ef9b7e-698a-52a5-8bcc-f3a24d449881',
      position: 2,
      isVisible: true,
      size: 180,
    },
  ],
});
