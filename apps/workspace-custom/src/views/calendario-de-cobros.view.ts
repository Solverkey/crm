import {
  defineView,
  ViewCalendarLayout,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '84b19f76-2c5d-4de7-8bf2-d015cd66ac85',
  name: 'Calendario de cobros',
  objectUniversalIdentifier: '28c125be-9e01-4135-9792-ee5405bfb012',
  type: ViewType.CALENDAR,
  icon: 'IconCalendar',
  position: 5,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  calendarLayout: ViewCalendarLayout.MONTH,
  calendarFieldMetadataUniversalIdentifier: '4f5a23e1-3529-4620-ad36-1db3f563bf56',
  fields: [
    {
      universalIdentifier: '5b3a7491-d978-401a-b59e-cb56569ab266',
      fieldMetadataUniversalIdentifier: '9374a050-c08d-4706-b2d4-28feeff54dcf',
      position: 3,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: '8195468b-4f4d-479f-b5f3-57430a051486',
      fieldMetadataUniversalIdentifier: '782da574-25a8-4631-a2cf-39c1e3ae5d58',
      position: 1,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: 'a65c8d1f-d8c1-4899-98c4-7b8e669553da',
      fieldMetadataUniversalIdentifier: 'b1bdf086-52a0-56e0-b4df-d2e1e50b08cc',
      position: 0,
      isVisible: true,
      size: 270,
    },
    {
      universalIdentifier: 'cf9787f5-657f-4cce-aeb9-c032006331b1',
      fieldMetadataUniversalIdentifier: '39584e68-967f-4806-83e0-a4b44a8941fa',
      position: 2,
      isVisible: true,
      size: 165,
    },
  ],
});
