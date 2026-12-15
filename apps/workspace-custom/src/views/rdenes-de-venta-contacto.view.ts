import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'c07a7cb0-0104-4dff-8220-c602f07e1207',
  name: 'Órdenes de venta (Contacto)',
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
      universalIdentifier: '0245d767-2fbc-4e5e-b3fd-118a9bfe1122',
      fieldMetadataUniversalIdentifier: '6fa9279d-d680-4c85-a8b2-08253c49e125',
      position: 4,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '4a2a7e04-ad92-49c8-8ddd-441e5f814c38',
      fieldMetadataUniversalIdentifier: '117d5ae5-7603-4458-af0d-f893ddadde25',
      position: 5,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: '5548aa5f-cb3f-4797-acaa-b15e2c2e1148',
      fieldMetadataUniversalIdentifier: '165ab0ca-86ef-4e64-b537-e0af8f3fe828',
      position: 2,
      isVisible: true,
      size: 125,
    },
    {
      universalIdentifier: '55a4347c-f746-45ce-a00c-18456eaa67f1',
      fieldMetadataUniversalIdentifier: '24a34652-0a38-5a7d-a14b-78a1400928f2',
      position: 0,
      isVisible: true,
      size: 245,
    },
    {
      universalIdentifier: '699a2616-4b65-4f70-b61c-d1c8040b9541',
      fieldMetadataUniversalIdentifier: 'b04ac15f-7995-4cb5-91ea-3cbcb53bdcde',
      position: 1,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'd4ed5e72-efcf-40c5-9750-f48b8b7adb71',
      fieldMetadataUniversalIdentifier: '46ce008a-c08e-4a77-973b-0f48e4720b4c',
      position: 6,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'df29cca6-a189-4d65-b1b5-0f146effac1c',
      fieldMetadataUniversalIdentifier: '4506fe10-a453-44bf-9f73-641fc2253a22',
      position: 3,
      isVisible: true,
      size: 215,
    },
  ],
  filters: [
    {
      universalIdentifier: '72eb9c03-8262-49c4-bf1f-bdf2875039ed',
      fieldMetadataUniversalIdentifier: '88589be3-8918-4886-a5e2-d69d2f6aeb79',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
    },
  ],
});
