import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '17b2189e-4e02-5170-a130-d174d7af2c7c',
  name: 'All Preguntas frecuentes',
  objectUniversalIdentifier: 'fb31d0ef-b903-48e1-b6fc-5a8f42d71939',
  type: ViewType.TABLE,
  icon: 'IconTable',
  position: 1,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '4d9fccca-97da-5d0e-b172-3809f496a136',
      fieldMetadataUniversalIdentifier: 'bac6a4b9-a33e-5329-a106-e67d665a4460',
      position: 0,
      isVisible: true,
      size: 428,
    },
    {
      universalIdentifier: '530a33e3-a670-5cc4-b737-66975371fcf4',
      fieldMetadataUniversalIdentifier: 'a5f8afe6-fe49-50b0-9c2d-c8c906a50ef7',
      position: 2,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '5ab1b9d1-bb7f-5aea-8802-604eabf35c1d',
      fieldMetadataUniversalIdentifier: '8882cee7-3fae-579c-9817-a9df95bcc9c7',
      position: 3,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '5dc74d41-c4c9-5d3a-89d2-62de7341c905',
      fieldMetadataUniversalIdentifier: '36a78346-5a1f-5084-86b6-0f39401686e7',
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'c32e49db-5f69-5d9c-baf1-eeab80716bbb',
      fieldMetadataUniversalIdentifier: 'dcf33f2a-e811-5e22-8544-47d95830df55',
      position: 4,
      isVisible: true,
      size: 180,
    },
  ],
});
