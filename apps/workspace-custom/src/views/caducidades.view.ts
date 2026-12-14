import {
  defineView,
  ViewCalendarLayout,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '7b0f8a35-8ee9-4def-9483-eddd517ba605',
  name: 'Caducidades',
  objectUniversalIdentifier: 'a5eeeea6-8a89-49a2-846e-337e9d34f903',
  type: ViewType.CALENDAR,
  icon: 'IconCalendar',
  position: 5,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  calendarLayout: ViewCalendarLayout.MONTH,
  calendarFieldMetadataUniversalIdentifier: '6c5b3cde-1b1b-4afd-a063-20452faed0ec',
  fields: [
    {
      universalIdentifier: '839da287-0521-4ce7-8589-cd0ff5c80814',
      fieldMetadataUniversalIdentifier: '3648ba29-95d1-47a9-9b51-615374c09ea5',
      position: 3,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: '97c89499-18f6-4eca-a367-fdb69c4f588a',
      fieldMetadataUniversalIdentifier: 'c7c12e75-8c41-501d-940c-96f3cccf1d25',
      position: 0,
      isVisible: true,
      size: 270,
    },
    {
      universalIdentifier: 'a72ee11a-bf9b-4732-97f7-a79824733de2',
      fieldMetadataUniversalIdentifier: '4cb6dbcb-5e1b-4586-85f2-974d5d64c0d5',
      position: 2,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: 'b59db38a-a101-4eb7-a45d-f56b34463435',
      fieldMetadataUniversalIdentifier: 'd73afb36-f952-441c-97d8-59a0f549981c',
      position: 1,
      isVisible: true,
      size: 165,
    },
  ],
});
