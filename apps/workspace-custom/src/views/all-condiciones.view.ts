import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'be4f8de6-f679-5a94-860c-6d57ba5345a2',
  name: 'All Condiciones',
  objectUniversalIdentifier: '1f906d39-d8c8-4ba3-a6a2-1d7b43f09eb2',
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
      universalIdentifier: '23b74b05-2153-5238-a953-7aaed6e10198',
      fieldMetadataUniversalIdentifier: '1cecb2b3-7cdc-532c-b434-9f845a61b343',
      position: 4,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'b095bbcf-67c2-55ac-a143-2b2866482ed9',
      fieldMetadataUniversalIdentifier: '80f782d4-835d-513f-b17b-1e35bab1fda8',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'dde515ce-e785-5502-99b7-84cd5a3894ac',
      fieldMetadataUniversalIdentifier: '3782fd55-ac10-568d-b3bf-2771374ba797',
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'f087da90-898d-5652-a3ed-74d8de10c228',
      fieldMetadataUniversalIdentifier: '17de27e6-5fce-5a24-9f19-6065c7136056',
      position: 3,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'fb9fbd41-beff-5e35-8ae8-41e515999e30',
      fieldMetadataUniversalIdentifier: 'b15e7fce-3da4-54fe-b548-7eb3ec90f160',
      position: 2,
      isVisible: true,
      size: 180,
    },
  ],
});
