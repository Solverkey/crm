import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '4b0bf10b-043a-5bda-8266-e9049e247a41',
  name: 'All Presupuestos',
  objectUniversalIdentifier: '1956efb6-0e83-4f4e-9081-deb7ac8b0699',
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
      universalIdentifier: '1f4754ff-3446-550f-8ecb-1505d6af1966',
      fieldMetadataUniversalIdentifier: 'bd4bed47-29bc-5bac-8170-25e9de3caf22',
      position: 33,
      isVisible: false,
      size: 140,
    },
    {
      universalIdentifier: '47bc17ec-00b2-5824-a6df-c7490d1ce029',
      fieldMetadataUniversalIdentifier: '5dcf24ac-7714-5f68-bd98-9ee97fa4b620',
      position: 31,
      isVisible: false,
      size: 140,
    },
    {
      universalIdentifier: '4ea45d5f-56c7-5bc7-96b4-062eed7105da',
      fieldMetadataUniversalIdentifier: '9d9b9d85-877a-5d4f-868d-6beacc8328b3',
      position: 0,
      isVisible: true,
      size: 220,
    },
    {
      universalIdentifier: '9d4e9b61-044f-5a4d-a2fd-31bb4f6e1757',
      fieldMetadataUniversalIdentifier: '4cac5649-82d6-5806-83bf-583baa486a56',
      position: 30,
      isVisible: false,
      size: 140,
    },
    {
      universalIdentifier: 'ce830370-ef2b-52f6-b1d3-2340e709ac15',
      fieldMetadataUniversalIdentifier: '0a80e8e0-c386-5245-bb64-761de60940b9',
      position: 32,
      isVisible: false,
      size: 140,
    },
  ],
});
