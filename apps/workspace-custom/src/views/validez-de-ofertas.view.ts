import {
  defineView,
  ViewCalendarLayout,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '3523fdad-7a34-4458-8f12-3c21734eae4b',
  name: 'Validez de ofertas',
  objectUniversalIdentifier: '1956efb6-0e83-4f4e-9081-deb7ac8b0699',
  type: ViewType.CALENDAR,
  icon: 'IconCalendar',
  position: 5,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  calendarLayout: ViewCalendarLayout.MONTH,
  calendarFieldMetadataUniversalIdentifier: 'c7b840a5-0746-40b8-baa8-6f1aceda0ae7',
  fields: [
    {
      universalIdentifier: '2676dd3d-ae89-4606-8c41-09e3ba927cec',
      fieldMetadataUniversalIdentifier: 'c69220e8-86cc-4dcb-8e01-1b7212068a29',
      position: 3,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: '30febde7-ca6b-46cf-b328-284a05e7b1cf',
      fieldMetadataUniversalIdentifier: '9d9b9d85-877a-5d4f-868d-6beacc8328b3',
      position: 0,
      isVisible: true,
      size: 270,
    },
    {
      universalIdentifier: '5d9dc627-77b1-4d16-80e1-8c43c15afe5c',
      fieldMetadataUniversalIdentifier: 'f511d078-4ab6-4c58-9f5f-15cb8e7ea353',
      position: 2,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: '8d200f00-f440-4ffd-9a68-1e089fcd483a',
      fieldMetadataUniversalIdentifier: '055703cb-7e49-422b-985c-574c1a14e41e',
      position: 1,
      isVisible: true,
      size: 165,
    },
  ],
});
