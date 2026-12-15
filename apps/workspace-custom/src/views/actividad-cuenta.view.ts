import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '8c85e830-9799-4e68-baf8-24fafa3ab3cf',
  name: 'Actividad (Cuenta)',
  objectUniversalIdentifier: 'b39fee78-72a5-4061-b56b-8102727f47ea',
  type: ViewType.TABLE_WIDGET,
  icon: 'IconTimelineEvent',
  position: 0,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '21b3a962-2014-49e5-ab9a-a8f18e2dcf14',
      fieldMetadataUniversalIdentifier: '08c09f53-76ba-4619-a246-66477684d2f2',
      position: 4,
      isVisible: true,
      size: 110,
    },
    {
      universalIdentifier: '5490d820-efd2-42f7-b9d2-a684e53380b3',
      fieldMetadataUniversalIdentifier: '5d7945db-c193-4556-a6d5-109a97fa9434',
      position: 1,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: '6ab0a55c-af0e-48b7-ae68-abee800d5db3',
      fieldMetadataUniversalIdentifier: '14d5c302-7426-4b23-a532-fcd9c72a3e5c',
      position: 6,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: '9321df12-c51e-4137-9399-da420659a29d',
      fieldMetadataUniversalIdentifier: 'cb0a6113-146c-4700-9d64-a818c56bb435',
      position: 5,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: 'c827fe10-8ac9-4ddf-871e-c104bb65a00f',
      fieldMetadataUniversalIdentifier: 'ffdabbb5-7bc9-4ce2-9cb5-e10a8eebd0aa',
      position: 3,
      isVisible: true,
      size: 360,
    },
    {
      universalIdentifier: 'd2b3582e-e375-4f45-ae80-2e0427590e41',
      fieldMetadataUniversalIdentifier: 'f227ddac-c5ce-5f9e-8d45-08c0fa257533',
      position: 0,
      isVisible: true,
      size: 220,
    },
    {
      universalIdentifier: 'ebeaec9d-4495-4d34-a71c-e0f82727ac3b',
      fieldMetadataUniversalIdentifier: '40bca8b6-3077-481e-8636-65a127a183c8',
      position: 2,
      isVisible: true,
      size: 170,
    },
  ],
  filters: [
    {
      universalIdentifier: 'fbdcb4d1-ce6e-4873-8b34-355ffb080743',
      fieldMetadataUniversalIdentifier: '1272d0cb-4ada-4928-8f96-090e7aa38c7c',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
    },
  ],
});
