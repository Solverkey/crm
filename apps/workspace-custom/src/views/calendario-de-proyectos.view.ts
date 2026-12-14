import {
  defineView,
  ViewCalendarLayout,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '7937ef8c-4be5-4e9a-8ea6-e41fe6396aff',
  name: 'Calendario de proyectos',
  objectUniversalIdentifier: 'd50fb14f-8cf1-4c76-8d06-011a07257840',
  type: ViewType.CALENDAR,
  icon: 'IconCalendar',
  position: 5,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  calendarLayout: ViewCalendarLayout.MONTH,
  calendarFieldMetadataUniversalIdentifier: '7a2b280f-c093-4912-aa25-ada0536121ec',
  calendarEndFieldMetadataUniversalIdentifier: '2bb30f43-53ca-4808-a2bd-47636e4122ff',
  fields: [
    {
      universalIdentifier: '03e11268-e920-4e3a-99bc-67eadc784b10',
      fieldMetadataUniversalIdentifier: '8a4ff282-3086-4342-9242-618ba12240ed',
      position: 1,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: '66049b23-4b91-4633-936c-46b7d076dce9',
      fieldMetadataUniversalIdentifier: '9bfbe36b-856f-5f5e-92e7-a9c7c5c59ee6',
      position: 0,
      isVisible: true,
      size: 270,
    },
    {
      universalIdentifier: '7ff83879-920d-406a-91f6-5f63332994ce',
      fieldMetadataUniversalIdentifier: '399fe24a-c275-4777-a370-8177a9c10192',
      position: 2,
      isVisible: true,
      size: 165,
    },
  ],
});
