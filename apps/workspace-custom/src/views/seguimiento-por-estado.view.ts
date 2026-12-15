import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'af6b3b08-b63e-4098-9766-4613e8c9b483',
  name: 'Seguimiento por estado',
  objectUniversalIdentifier: '62811a02-d6b7-41af-9a29-34fabf549080',
  type: ViewType.KANBAN,
  icon: 'IconLayoutKanban',
  position: 5,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  mainGroupByFieldMetadataUniversalIdentifier: 'b0dbb614-6223-4ad5-b710-25e9bb0a73f4',
  kanbanColumnWidth: 260,
  fields: [
    {
      universalIdentifier: '16d2ac02-9daa-4131-b84c-1fae947e9170',
      fieldMetadataUniversalIdentifier: '3dd73e76-5184-401c-87c0-42709e831bbe',
      position: 2,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: '6b248fab-bc82-4ff0-87fe-d4ce33cced78',
      fieldMetadataUniversalIdentifier: '9422c0bc-ee26-51e3-8dba-7ff5c975e9e8',
      position: 0,
      isVisible: true,
      size: 270,
    },
    {
      universalIdentifier: '881dc598-0b01-4ada-86bb-8673eb78fee4',
      fieldMetadataUniversalIdentifier: '5596b7e1-1397-427c-b94f-d531cdea8b35',
      position: 1,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: '8ccb0773-010e-47a2-8cc7-7b44ada59957',
      fieldMetadataUniversalIdentifier: '7fa554b3-f648-495a-9ed0-329903e478ea',
      position: 3,
      isVisible: true,
      size: 165,
    },
  ],
  groups: [
    {
      universalIdentifier: '460f2c1b-17ad-464b-bacc-9db4c17a87ff',
      fieldValue: '',
      position: 4,
      isVisible: true,
    },
    {
      universalIdentifier: '88696711-f95b-4a67-9e44-93bfc9c1d8a8',
      fieldValue: 'NEW',
      position: 0,
      isVisible: true,
    },
    {
      universalIdentifier: 'a13b0e3d-33ed-4a85-b598-72b0211b70ce',
      fieldValue: 'DISQUALIFIED',
      position: 3,
      isVisible: true,
    },
    {
      universalIdentifier: 'b3f504e3-de40-4b48-aea3-508023df4370',
      fieldValue: 'CONTACTED',
      position: 1,
      isVisible: true,
    },
    {
      universalIdentifier: 'b68db890-88e5-41dd-a830-27d65c6c1c7b',
      fieldValue: 'QUALIFIED',
      position: 2,
      isVisible: true,
    },
  ],
});
