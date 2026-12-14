import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '38422de2-ac71-5007-9418-a4da38f56cda',
  name: 'All Costes por proveedor',
  objectUniversalIdentifier: '7aa9248d-9ca5-4c39-a4df-4cb7ae94b7b3',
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
      universalIdentifier: '7ca68cdd-7406-5243-9920-245b85af5e06',
      fieldMetadataUniversalIdentifier: '398ea5eb-6761-511b-a661-3a42e22f51ef',
      position: 4,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '8f61d41b-9d7a-5dec-b40c-bb9046c7f34c',
      fieldMetadataUniversalIdentifier: 'b5db6767-11e5-5d4b-9b0c-1175bd6accda',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'a18f6b1d-c349-5d5a-ae98-130cb4427cf7',
      fieldMetadataUniversalIdentifier: '3e284f89-3974-5da5-a2ee-ad39833292c5',
      position: 2,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'e49f657f-b2a5-56f3-b6db-17bd2bc65249',
      fieldMetadataUniversalIdentifier: '6d275c74-d6ae-5cb8-ba38-25560f23e71e',
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'fe2cacdc-6ad9-566d-b999-ee1ef457f1cb',
      fieldMetadataUniversalIdentifier: 'f6be5ffe-fa75-55a3-92f9-7385c8c960cf',
      position: 3,
      isVisible: true,
      size: 180,
    },
  ],
});
