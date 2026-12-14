import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '046c8bb6-7d09-43bd-98de-da959d8d3cfc',
  name: 'Condiciones',
  objectUniversalIdentifier: '1f906d39-d8c8-4ba3-a6a2-1d7b43f09eb2',
  type: ViewType.TABLE_WIDGET,
  icon: 'IconTable',
  position: 0,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '0044a81f-0ac7-4ab0-9e0f-6ed820337ff7',
      fieldMetadataUniversalIdentifier: '805b9641-5d54-4209-bea2-9fdeb83e2e7a',
      position: 1,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '334c62ed-cf83-4234-bf40-57eab025c7b5',
      fieldMetadataUniversalIdentifier: 'af87a8fe-cd7c-4719-98c8-c1d26036beb0',
      position: 2,
      isVisible: true,
      size: 430,
    },
    {
      universalIdentifier: 'f47102aa-6dd5-455e-a7a2-f37edbb8920f',
      fieldMetadataUniversalIdentifier: '80f782d4-835d-513f-b17b-1e35bab1fda8',
      position: 0,
      isVisible: true,
      size: 245,
    },
  ],
  filters: [
    {
      universalIdentifier: 'a3d3af7c-67a2-4df8-af39-521d6e42db92',
      fieldMetadataUniversalIdentifier: '98a6dd29-09ea-44c2-aab2-a12a8703011e',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
    },
  ],
});
