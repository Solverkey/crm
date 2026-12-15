import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '8ce1fecf-d277-5e23-b691-e927641a6b27',
  name: 'All Activos',
  objectUniversalIdentifier: 'a5eeeea6-8a89-49a2-846e-337e9d34f903',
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
      universalIdentifier: '4ed2936b-c141-5816-8e15-c071c4421010',
      fieldMetadataUniversalIdentifier: '8a2b7c27-1de0-59a9-b0ae-af09a5bcc5a8',
      position: 40,
      isVisible: false,
      size: 140,
    },
    {
      universalIdentifier: '74b3c658-2c83-53c1-8523-64d393492456',
      fieldMetadataUniversalIdentifier: '9f54cecd-e9cf-599f-a109-e11225176e10',
      position: 40,
      isVisible: false,
      size: 140,
    },
    {
      universalIdentifier: '95d6e711-c994-5c09-acac-c97998811aec',
      fieldMetadataUniversalIdentifier: '88d5a9f1-1a7a-58a9-bd3e-9869ea7dc541',
      position: 40,
      isVisible: false,
      size: 140,
    },
    {
      universalIdentifier: 'a032062a-b51d-5bd5-8a43-c5874abd9f0c',
      fieldMetadataUniversalIdentifier: 'c7c12e75-8c41-501d-940c-96f3cccf1d25',
      position: 0,
      isVisible: true,
      size: 240,
    },
    {
      universalIdentifier: 'bff59fe0-ea7d-5bb8-8b6d-33af71681fec',
      fieldMetadataUniversalIdentifier: '4aebd380-8e3c-52f7-b3e8-85eed042637e',
      position: 40,
      isVisible: false,
      size: 140,
    },
  ],
});
