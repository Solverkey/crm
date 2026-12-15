import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'df9b0e91-3f74-4f69-b4a2-8e7e2ff7d16b',
  name: 'Órdenes de venta (Presupuesto)',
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
      universalIdentifier: '20b6ec42-361a-4e4c-9d61-434f4ec807f6',
      fieldMetadataUniversalIdentifier: '4506fe10-a453-44bf-9f73-641fc2253a22',
      position: 3,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: '31541732-6d10-4e9d-8b37-be6a6c671e91',
      fieldMetadataUniversalIdentifier: 'b04ac15f-7995-4cb5-91ea-3cbcb53bdcde',
      position: 1,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '44ae1c28-7eb8-4acd-83df-60304f317288',
      fieldMetadataUniversalIdentifier: '46ce008a-c08e-4a77-973b-0f48e4720b4c',
      position: 5,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '9139f7d9-b15f-4b41-8d0e-d89024b7379b',
      fieldMetadataUniversalIdentifier: '6fa9279d-d680-4c85-a8b2-08253c49e125',
      position: 4,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'bc30876e-26ad-4c76-8533-3cf9b1c8e4a5',
      fieldMetadataUniversalIdentifier: '24a34652-0a38-5a7d-a14b-78a1400928f2',
      position: 0,
      isVisible: true,
      size: 245,
    },
    {
      universalIdentifier: 'fcff6db4-52b3-469b-b4b0-b0e50967f192',
      fieldMetadataUniversalIdentifier: '165ab0ca-86ef-4e64-b537-e0af8f3fe828',
      position: 2,
      isVisible: true,
      size: 125,
    },
    {
      universalIdentifier: 'ff54f9d0-12d8-426b-8a4c-6c75f2dcee01',
      fieldMetadataUniversalIdentifier: 'e72cbc9a-4973-4ffc-945d-41685ad5f6d3',
      position: 6,
      isVisible: true,
      size: 155,
    },
  ],
  filters: [
    {
      universalIdentifier: '0d65e37f-13ee-4877-b2a1-611081a22492',
      fieldMetadataUniversalIdentifier: '117d5ae5-7603-4458-af0d-f893ddadde25',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
    },
  ],
});
