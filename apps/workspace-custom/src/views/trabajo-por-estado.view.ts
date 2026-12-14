import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'a9483efa-c005-49bc-8926-740738b5e147',
  name: 'Trabajo por estado',
  objectUniversalIdentifier: 'd4b106a0-8b93-49e0-aa39-24bf7bb793a5',
  type: ViewType.KANBAN,
  icon: 'IconLayoutKanban',
  position: 5,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  mainGroupByFieldMetadataUniversalIdentifier: '57b56ab8-3645-487b-b7b0-9e6d626e8fd3',
  kanbanColumnWidth: 260,
  fields: [
    {
      universalIdentifier: '26d541b1-00fa-4333-ad03-7cce72079f63',
      fieldMetadataUniversalIdentifier: '72f8f9c7-19c6-5dc3-a89a-a17597c049e5',
      position: 0,
      isVisible: true,
      size: 270,
    },
    {
      universalIdentifier: '2e2e1e8f-e167-4784-8252-8bdf4967cbfa',
      fieldMetadataUniversalIdentifier: '41175949-6dfd-4f65-8c8f-4fa388d41bce',
      position: 1,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: 'a4d9a1b4-3d60-40ea-9e17-b2dffe5197dd',
      fieldMetadataUniversalIdentifier: '306aa658-823b-4c32-bb90-a2b9fea7ffaf',
      position: 2,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: 'c12afdab-6343-4ce3-a191-010296ed4e95',
      fieldMetadataUniversalIdentifier: 'c7deadb5-8c5a-4dce-9214-d640bc1b63cc',
      position: 3,
      isVisible: true,
      size: 165,
    },
  ],
  groups: [
    {
      universalIdentifier: '177fc2d6-9df4-429c-976a-7630361bf2c2',
      fieldValue: 'OPEN',
      position: 0,
      isVisible: true,
    },
    {
      universalIdentifier: '58c980e0-50a5-421a-8b45-b2be35a9f7d6',
      fieldValue: 'CANCELLED',
      position: 3,
      isVisible: true,
    },
    {
      universalIdentifier: '77e3ad44-ace3-4f1f-be93-7b60f8402cb2',
      fieldValue: '',
      position: 4,
      isVisible: true,
    },
    {
      universalIdentifier: 'e4d73ee3-339b-4ad9-b21c-c0961313d647',
      fieldValue: 'IN_PROGRESS',
      position: 1,
      isVisible: true,
    },
    {
      universalIdentifier: 'f4de6229-c7e9-43bb-bf19-f1be1e48abeb',
      fieldValue: 'DONE',
      position: 2,
      isVisible: true,
    },
  ],
});
