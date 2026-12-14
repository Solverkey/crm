import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewSortDirection,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'b87b15c7-db64-48e5-ab47-624c1c3e3093',
  name: 'Conversación del ticket',
  objectUniversalIdentifier: '685079e6-cca7-4393-aa70-a20d9cd79610',
  type: ViewType.TABLE_WIDGET,
  icon: 'IconMessages',
  position: 41,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '4e51c8bf-554a-434b-b90a-bf8f5319b572',
      fieldMetadataUniversalIdentifier: '449597b0-e5df-4075-9d49-a8a91e3ef86a',
      position: 1,
      isVisible: true,
      size: 465,
    },
    {
      universalIdentifier: '5c838113-19e0-4434-94f7-961fbfd231b7',
      fieldMetadataUniversalIdentifier: 'fe96c1c1-f5ce-46c5-8706-fb8831b593ed',
      position: 5,
      isVisible: true,
      size: 136,
    },
    {
      universalIdentifier: '71c8e006-eeb2-43cf-907e-e21345b7e8ec',
      fieldMetadataUniversalIdentifier: 'd9e79ce7-6796-5777-b061-50815296cf2b',
      position: 3,
      isVisible: true,
      size: 175,
    },
    {
      universalIdentifier: '925327a8-b010-4684-b1c5-7843fb3c43a3',
      fieldMetadataUniversalIdentifier: '0e77b711-219e-400c-aef2-b65a59401efb',
      position: 4,
      isVisible: true,
      size: 130,
    },
    {
      universalIdentifier: 'cbebbe5d-1761-4c73-81c3-dd0f0238965a',
      fieldMetadataUniversalIdentifier: 'ec6e936a-59da-457a-bd9b-0c3834b74d88',
      position: 2,
      isVisible: true,
      size: 132,
    },
    {
      universalIdentifier: 'e2d42a61-209f-4638-834b-bd48a1647ed6',
      fieldMetadataUniversalIdentifier: '5e95f67d-e3b8-59e0-9dee-5cfeb14327bf',
      position: 0,
      isVisible: true,
      size: 202,
    },
  ],
  filters: [
    {
      universalIdentifier: '3c63eccc-3b3f-4b45-9898-7e51b87b4fb6',
      fieldMetadataUniversalIdentifier: '7047d450-7fd3-4898-9179-1fde8bcff619',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds":[],"isCurrentRecordSelected":true}',
    },
  ],
  sorts: [
    {
      universalIdentifier: 'ff4f55f9-6349-4e5b-9876-56e7bc081f9e',
      fieldMetadataUniversalIdentifier: 'd9e79ce7-6796-5777-b061-50815296cf2b',
      direction: ViewSortDirection.ASC,
    },
  ],
});
