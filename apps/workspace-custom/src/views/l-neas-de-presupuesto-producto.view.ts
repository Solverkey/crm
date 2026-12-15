import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '2ca47ab9-e4df-490e-a879-d3018a0e77ad',
  name: 'Líneas de presupuesto (Producto)',
  objectUniversalIdentifier: '77563e81-5090-4ad7-8061-adec0622e5f3',
  type: ViewType.TABLE_WIDGET,
  icon: 'IconList',
  position: 0,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '33b3c322-9d08-4e48-8347-1048ad977425',
      fieldMetadataUniversalIdentifier: 'd5444d5a-0fea-4cd5-b9d6-ed8506b780d0',
      position: 1,
      isVisible: true,
      size: 125,
    },
    {
      universalIdentifier: '44da40dd-e07e-4aa8-8d51-e39f0cd8f182',
      fieldMetadataUniversalIdentifier: '94c495d1-3489-4553-8f37-9e159a78f90e',
      position: 3,
      isVisible: true,
      size: 125,
    },
    {
      universalIdentifier: '5657d501-7e19-4de1-a2d3-c8e1603b7bd0',
      fieldMetadataUniversalIdentifier: 'f730df88-75d5-47d6-b5c5-f18440cb3f8f',
      position: 6,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: '7e474702-9d64-48bf-9c32-51c2a82a36af',
      fieldMetadataUniversalIdentifier: '06e09a90-5c06-4bdb-aecf-b82171b12167',
      position: 5,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'a205740c-df4d-4527-a02a-3bb22e49610a',
      fieldMetadataUniversalIdentifier: '52e3173b-e097-4648-9ca2-59597bfcc30e',
      position: 4,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'e76bb35d-65ab-4d84-86d2-6796ee572cfc',
      fieldMetadataUniversalIdentifier: '7d0294ee-bb97-4277-b13d-ee10ebf65f3b',
      position: 2,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'edbd7521-f664-42fe-a9ae-0bc5871a67d6',
      fieldMetadataUniversalIdentifier: 'a41d1373-50d4-5965-ac9b-4fce681ea8c0',
      position: 0,
      isVisible: true,
      size: 245,
    },
  ],
  filters: [
    {
      universalIdentifier: '034d5fd1-4967-46d1-a0c2-5c68f4bd688e',
      fieldMetadataUniversalIdentifier: 'c53f5945-023f-4de8-b976-abc36d8f53ba',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
    },
  ],
});
