import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '677eede3-bead-5f86-9611-3d3893d853c8',
  name: 'All Posibles clientes',
  objectUniversalIdentifier: '62811a02-d6b7-41af-9a29-34fabf549080',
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
      universalIdentifier: '69e5d63e-5f6e-5797-9266-6cbd84b8c7f1',
      fieldMetadataUniversalIdentifier: '7f4bde5a-3e00-5e6a-a0ce-d0e2063afb3b',
      position: 3,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'c50d069a-f9fe-5d37-aea9-ff37ba351e8e',
      fieldMetadataUniversalIdentifier: '58ad8745-3063-5480-b344-183f83a1cb0a',
      position: 2,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'd6fa6e0f-3a04-5d43-8901-e380af116fe7',
      fieldMetadataUniversalIdentifier: '9e177ed5-28c1-5a47-9e74-d3fc208aa24e',
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'e2c7820b-6ff5-544d-9958-78a49f4ef294',
      fieldMetadataUniversalIdentifier: '9422c0bc-ee26-51e3-8dba-7ff5c975e9e8',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'f947f14d-32cf-5303-a149-d24522c3b849',
      fieldMetadataUniversalIdentifier: '2208551e-9832-53fc-8092-2239a13e14ce',
      position: 4,
      isVisible: true,
      size: 180,
    },
  ],
});
