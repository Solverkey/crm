import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'dfae170f-b094-4e52-920c-94c5721e6a2a',
  name: 'Órdenes de venta (Trato)',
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
      universalIdentifier: '2290858c-56ae-46dd-bd92-f2ab0c6f1ab9',
      fieldMetadataUniversalIdentifier: '4506fe10-a453-44bf-9f73-641fc2253a22',
      position: 3,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: '39978f63-4ced-4e0f-a179-efcd251160c5',
      fieldMetadataUniversalIdentifier: '46ce008a-c08e-4a77-973b-0f48e4720b4c',
      position: 6,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'b77c26db-be77-488a-9c8f-aa116f1ba9b1',
      fieldMetadataUniversalIdentifier: '24a34652-0a38-5a7d-a14b-78a1400928f2',
      position: 0,
      isVisible: true,
      size: 245,
    },
    {
      universalIdentifier: 'c8afb979-6939-420d-9ad8-dd0a6c6ca259',
      fieldMetadataUniversalIdentifier: 'b04ac15f-7995-4cb5-91ea-3cbcb53bdcde',
      position: 1,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'd3b5274c-fad2-4fb1-b3ba-94417e9efd65',
      fieldMetadataUniversalIdentifier: '117d5ae5-7603-4458-af0d-f893ddadde25',
      position: 5,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: 'e3859a23-3532-4c5c-a090-8b6f99241ef1',
      fieldMetadataUniversalIdentifier: '6fa9279d-d680-4c85-a8b2-08253c49e125',
      position: 4,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'fd22ef87-ceb8-41bc-9313-a37f9270cb07',
      fieldMetadataUniversalIdentifier: '165ab0ca-86ef-4e64-b537-e0af8f3fe828',
      position: 2,
      isVisible: true,
      size: 125,
    },
  ],
  filters: [
    {
      universalIdentifier: '6495213b-0067-4d3f-bf17-47704fd02bd6',
      fieldMetadataUniversalIdentifier: 'abd083d7-e7be-49f6-ac38-3cae04946c4c',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
    },
  ],
});
