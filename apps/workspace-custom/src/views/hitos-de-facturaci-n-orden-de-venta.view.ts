import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '3d02ac22-2a56-4928-8593-abec3787b361',
  name: 'Hitos de facturación (Orden de venta)',
  objectUniversalIdentifier: '28c125be-9e01-4135-9792-ee5405bfb012',
  type: ViewType.TABLE_WIDGET,
  icon: 'IconReceipt',
  position: 0,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '13d25df2-9ba5-4983-980b-3b8f007ccae7',
      fieldMetadataUniversalIdentifier: 'caae4c19-fc1a-4706-8ff2-39ce4591049b',
      position: 5,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: '23e7f46f-1ffb-459b-a36d-033d9e1a8452',
      fieldMetadataUniversalIdentifier: '89b6d513-2ee5-426c-b4cd-50daeddb2127',
      position: 6,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '24ef1528-54ee-4776-bb1e-dc62794b7d07',
      fieldMetadataUniversalIdentifier: '782da574-25a8-4631-a2cf-39c1e3ae5d58',
      position: 3,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '288ea775-bfc4-4513-b4c8-56eb2788085c',
      fieldMetadataUniversalIdentifier: '9374a050-c08d-4706-b2d4-28feeff54dcf',
      position: 2,
      isVisible: true,
      size: 125,
    },
    {
      universalIdentifier: '36b60b81-d8fc-4e60-b9bb-fd0ecf62a0b3',
      fieldMetadataUniversalIdentifier: 'b1bdf086-52a0-56e0-b4df-d2e1e50b08cc',
      position: 0,
      isVisible: true,
      size: 245,
    },
    {
      universalIdentifier: '98c54c20-202c-402a-9c2e-dcd664875d17',
      fieldMetadataUniversalIdentifier: '4f5a23e1-3529-4620-ad36-1db3f563bf56',
      position: 1,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'f79431b6-88ac-43e2-8a85-7777b0a27cc5',
      fieldMetadataUniversalIdentifier: '39584e68-967f-4806-83e0-a4b44a8941fa',
      position: 4,
      isVisible: true,
      size: 215,
    },
  ],
  filters: [
    {
      universalIdentifier: 'd3e72355-edab-4d77-967f-4ca427285c06',
      fieldMetadataUniversalIdentifier: '0e54669d-a037-436e-ac03-c5acba9eea23',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
    },
  ],
});
