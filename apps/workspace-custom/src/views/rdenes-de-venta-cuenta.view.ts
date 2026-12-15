import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'd3310c08-76e1-4ae3-9835-d27488279343',
  name: 'Órdenes de venta (Cuenta)',
  objectUniversalIdentifier: 'd1d0f6ab-9e49-4fda-bd90-8bd812d312f9',
  type: ViewType.TABLE_WIDGET,
  icon: 'IconTruck',
  position: 0,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '30d5d5c2-a50f-4fd4-b466-418528703447',
      fieldMetadataUniversalIdentifier: 'b04ac15f-7995-4cb5-91ea-3cbcb53bdcde',
      position: 1,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '438adb2c-891f-4b62-8d1f-4322509f5a24',
      fieldMetadataUniversalIdentifier: 'e72cbc9a-4973-4ffc-945d-41685ad5f6d3',
      position: 6,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '5f5773b2-abb2-4575-9d1b-0651f8e88aa5',
      fieldMetadataUniversalIdentifier: '24a34652-0a38-5a7d-a14b-78a1400928f2',
      position: 0,
      isVisible: true,
      size: 245,
    },
    {
      universalIdentifier: '7b4555c1-9708-4923-b5e3-583064a2a85b',
      fieldMetadataUniversalIdentifier: '165ab0ca-86ef-4e64-b537-e0af8f3fe828',
      position: 2,
      isVisible: true,
      size: 125,
    },
    {
      universalIdentifier: '8fedb3d7-9ad7-4b88-860f-5b6ed2e9c9f3',
      fieldMetadataUniversalIdentifier: '117d5ae5-7603-4458-af0d-f893ddadde25',
      position: 4,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: 'a48524b8-165a-48d8-af5f-067dbb7b8be8',
      fieldMetadataUniversalIdentifier: '46ce008a-c08e-4a77-973b-0f48e4720b4c',
      position: 5,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'ed6e7b8a-2bc8-4aef-9639-e05cc1485dbf',
      fieldMetadataUniversalIdentifier: '6fa9279d-d680-4c85-a8b2-08253c49e125',
      position: 3,
      isVisible: true,
      size: 155,
    },
  ],
  filters: [
    {
      universalIdentifier: '51e88f66-5b5c-494b-a5aa-ea775cbeb5d9',
      fieldMetadataUniversalIdentifier: '4506fe10-a453-44bf-9f73-641fc2253a22',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
    },
  ],
});
