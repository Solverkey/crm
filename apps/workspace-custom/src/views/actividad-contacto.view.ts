import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'a1a44522-ed75-42a6-bb42-4c0f0fb1b430',
  name: 'Actividad (Contacto)',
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
      universalIdentifier: '425111c5-3652-4b33-be86-4efb26ec1bde',
      fieldMetadataUniversalIdentifier: '40bca8b6-3077-481e-8636-65a127a183c8',
      position: 2,
      isVisible: true,
      size: 170,
    },
    {
      universalIdentifier: '7a307c70-98a8-443b-99b9-898a37e6d2c2',
      fieldMetadataUniversalIdentifier: '5d7945db-c193-4556-a6d5-109a97fa9434',
      position: 1,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: 'a00364de-82ad-41da-b0d4-4602db8d5958',
      fieldMetadataUniversalIdentifier: 'cb0a6113-146c-4700-9d64-a818c56bb435',
      position: 5,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: 'b6d48dc5-78ce-41fd-a092-81204bd8dffa',
      fieldMetadataUniversalIdentifier: 'ffdabbb5-7bc9-4ce2-9cb5-e10a8eebd0aa',
      position: 3,
      isVisible: true,
      size: 360,
    },
    {
      universalIdentifier: 'c87654d3-1ac1-4966-925e-1d5fa7d8d32c',
      fieldMetadataUniversalIdentifier: '1272d0cb-4ada-4928-8f96-090e7aa38c7c',
      position: 6,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: 'd721237f-3cdd-4a51-a08f-c3dd2d1c6b0e',
      fieldMetadataUniversalIdentifier: '08c09f53-76ba-4619-a246-66477684d2f2',
      position: 4,
      isVisible: true,
      size: 110,
    },
    {
      universalIdentifier: 'effd53f0-2b6a-4057-bb87-24f5fca444a3',
      fieldMetadataUniversalIdentifier: 'f227ddac-c5ce-5f9e-8d45-08c0fa257533',
      position: 0,
      isVisible: true,
      size: 220,
    },
  ],
  filters: [
    {
      universalIdentifier: 'e74a959a-c0ce-4341-9975-6697f3b3d40c',
      fieldMetadataUniversalIdentifier: '14d5c302-7426-4b23-a532-fcd9c72a3e5c',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
    },
  ],
});
