import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'ec13332b-1c5f-4563-ad06-12f54c61692e',
  name: 'Operaciones · Equipo',
  objectUniversalIdentifier: '5f2dd65c-98e5-43e2-89be-78e411cd3ba9',
  type: ViewType.TABLE,
  icon: 'IconTable',
  position: 19,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '38bf4bf6-c3c0-4f2f-b02e-57eea3b9613b',
      fieldMetadataUniversalIdentifier: '1ea24c61-4688-5629-a7a8-1adebc96afed',
      position: 0,
      isVisible: true,
      size: 240,
    },
    {
      universalIdentifier: '5f57b8d6-0efa-4b6d-abb3-a5d92aaa1e60',
      fieldMetadataUniversalIdentifier: 'f7647ce6-53ae-4f62-8842-0688cf61edb6',
      position: 4,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: '6ed72988-e8d8-48e3-afce-03a63abb0252',
      fieldMetadataUniversalIdentifier: '90993237-35e1-4a3d-94fd-741504bc4927',
      position: 3,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: '8ed90031-69a7-426f-abfe-d88bbdf0cd53',
      fieldMetadataUniversalIdentifier: '880e82b0-bae2-4e7a-924a-a12adf48705f',
      position: 5,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: 'c50034db-e4df-41b8-940b-f7754c1565e2',
      fieldMetadataUniversalIdentifier: '594f5321-2e37-495c-b0f8-86cd44dcabe8',
      position: 2,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: 'dd41b5df-3a44-49b5-8f3c-e9a92b5a08ec',
      fieldMetadataUniversalIdentifier: '862742b4-0d33-4243-b03c-e4f01c0c6515',
      position: 1,
      isVisible: true,
      size: 165,
    },
  ],
});
