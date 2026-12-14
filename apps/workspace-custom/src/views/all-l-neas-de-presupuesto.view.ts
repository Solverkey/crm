import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '4c631ddb-1e3c-5831-88e0-7e3fa90ae3a2',
  name: 'All Líneas de presupuesto',
  objectUniversalIdentifier: '77563e81-5090-4ad7-8061-adec0622e5f3',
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
      universalIdentifier: '2f3e7b1a-31bc-5ca9-829f-56995dbdcbd9',
      fieldMetadataUniversalIdentifier: '93c36928-0f57-54a6-b268-dd6c4a457d61',
      position: 32,
      isVisible: false,
      size: 140,
    },
    {
      universalIdentifier: '2fab6d41-f9da-5dd5-8753-de93c100c054',
      fieldMetadataUniversalIdentifier: '128d9a84-1ece-5933-b43b-9e549cf5f2b7',
      position: 33,
      isVisible: false,
      size: 140,
    },
    {
      universalIdentifier: '604280e8-e806-531f-9a0a-10f326d959e9',
      fieldMetadataUniversalIdentifier: '16911a7d-d091-5819-b7ed-d42f70787745',
      position: 31,
      isVisible: false,
      size: 140,
    },
    {
      universalIdentifier: 'f5666671-1581-5715-a745-a55acc88b591',
      fieldMetadataUniversalIdentifier: '32123efd-4e82-53d6-a0dc-f03294d63677',
      position: 30,
      isVisible: false,
      size: 140,
    },
    {
      universalIdentifier: 'ff5cf0f9-b50e-50b0-9e0d-686ef8d5f907',
      fieldMetadataUniversalIdentifier: 'a41d1373-50d4-5965-ac9b-4fce681ea8c0',
      position: 0,
      isVisible: true,
      size: 260,
    },
  ],
});
