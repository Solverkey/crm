import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '9577f89c-db30-428b-8c2c-b46915f61f01',
  name: 'Tratos de la cuenta',
  objectUniversalIdentifier: '20202020-9549-49dd-b2b2-883999db8938',
  type: ViewType.TABLE_WIDGET,
  icon: 'IconTargetArrow',
  position: 0,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '09f5d882-7567-42bc-991e-86c037bb8f4c',
      fieldMetadataUniversalIdentifier: '20202020-6f76-477d-8551-28cd65b2b4b9',
      position: 1,
      isVisible: true,
      size: 130,
    },
    {
      universalIdentifier: '2a93421b-2b97-4cf8-bdde-e0c8f6130b5c',
      fieldMetadataUniversalIdentifier: '20202020-527e-44d6-b1ac-c4158d307b97',
      position: 4,
      isVisible: true,
      size: 130,
    },
    {
      universalIdentifier: '2f00993d-6da6-4e9e-adc0-4da9a76dc68a',
      fieldMetadataUniversalIdentifier: '20202020-583e-4642-8533-db761d5fa82f',
      position: 2,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: '507ed20e-1664-4e6c-bf35-192fe41adafd',
      fieldMetadataUniversalIdentifier: '20202020-be7e-4d1e-8e19-3d5c7c4b9f2a',
      position: 5,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: '82aa495b-b6bf-4c64-9ddf-7120f3dd1162',
      fieldMetadataUniversalIdentifier: 'a5facb3f-ccea-4655-8447-68bf1e35f36e',
      position: 3,
      isVisible: true,
      size: 130,
    },
    {
      universalIdentifier: 'a1caadb7-fe15-4b96-87a8-1c5d997009f4',
      fieldMetadataUniversalIdentifier: 'd786cab0-ea70-4ec9-9e4a-7933c469120d',
      position: 6,
      isVisible: true,
      size: 220,
    },
    {
      universalIdentifier: 'ab2b24a6-b536-4f55-80e3-cbe19e8d75f3',
      fieldMetadataUniversalIdentifier: '20202020-8609-4f65-a2d9-44009eb422b5',
      position: 0,
      isVisible: true,
      size: 220,
    },
  ],
  filters: [
    {
      universalIdentifier: '285a5cb9-04c6-4df7-b68c-896f2e08b74d',
      fieldMetadataUniversalIdentifier: '20202020-cbac-457e-b565-adece5fc815f',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
    },
  ],
});
