import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '4a473e55-1a98-5e7a-be84-f048123a05e4',
  name: 'All Sedes',
  objectUniversalIdentifier: '6730dd0d-3cde-45bd-a928-c643485ccdf0',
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
      universalIdentifier: '142273a8-fe57-5d06-8fec-4e2981461762',
      fieldMetadataUniversalIdentifier: '524473ea-338f-55cf-be9e-c7c2a72c7d51',
      position: 4,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '25b41430-0b01-5c00-9ef5-ba9af8cd8a6d',
      fieldMetadataUniversalIdentifier: '5b9d8303-394e-5a05-bf1e-239eac49571e',
      position: 3,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '5c74c808-d0fc-50d4-bc49-34be5b4b58e0',
      fieldMetadataUniversalIdentifier: '10c3468a-d65e-56b3-bfa5-00f5233397bc',
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '9627d1d9-3ab9-50a6-b564-b65d7811b578',
      fieldMetadataUniversalIdentifier: 'e88fb6bf-e3e7-5836-8182-2d5b965da407',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'f83dea3c-df09-55ab-9f4c-f42222a4dbf2',
      fieldMetadataUniversalIdentifier: '6936f398-4e9b-55aa-a451-8393ef22b907',
      position: 2,
      isVisible: true,
      size: 180,
    },
  ],
});
