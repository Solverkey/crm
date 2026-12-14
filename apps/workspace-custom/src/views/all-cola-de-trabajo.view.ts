import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '454a62ea-aebe-5778-bb49-2ad1f198af16',
  name: 'All Cola de trabajo',
  objectUniversalIdentifier: 'd4b106a0-8b93-49e0-aa39-24bf7bb793a5',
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
      universalIdentifier: '2549e176-e864-5742-bfd5-93b140148377',
      fieldMetadataUniversalIdentifier: '72f8f9c7-19c6-5dc3-a89a-a17597c049e5',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '55a58ac9-2c27-54fd-a273-8f4b98d3356a',
      fieldMetadataUniversalIdentifier: '7ba7d67c-e7a9-5208-834c-4f0a918c3f13',
      position: 4,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '5aed7d96-00c9-58be-a7cb-8e857abfd835',
      fieldMetadataUniversalIdentifier: 'edd3bd0d-f573-518c-a6f0-aeca40e6940d',
      position: 2,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '97664f52-51be-5f6d-89ca-99667b3b4880',
      fieldMetadataUniversalIdentifier: '9d45814f-50b2-58d3-b26e-2b96f38a9ba3',
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'b896c9e1-0a93-5006-b82d-642850e5cfcb',
      fieldMetadataUniversalIdentifier: 'da7376e7-d8ef-59f8-bd8d-69871f25d062',
      position: 3,
      isVisible: true,
      size: 180,
    },
  ],
});
