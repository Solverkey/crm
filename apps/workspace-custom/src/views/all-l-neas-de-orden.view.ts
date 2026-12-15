import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'a02f6426-0c8a-5399-80d9-4d5edebac463',
  name: 'All Líneas de orden',
  objectUniversalIdentifier: '2d0d231a-049d-4e26-ba7f-fcfc3c4c5bcc',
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
      universalIdentifier: '05db262e-6a9b-5dff-af98-6347edc29b51',
      fieldMetadataUniversalIdentifier: '2626eeef-c53e-5ca6-a53c-c172f421866d',
      position: 40,
      isVisible: false,
      size: 140,
    },
    {
      universalIdentifier: '147a3c69-c919-563e-8d0a-b31ff70fcdc6',
      fieldMetadataUniversalIdentifier: 'c69201f1-27a1-538a-9996-5026a3d2c587',
      position: 40,
      isVisible: false,
      size: 140,
    },
    {
      universalIdentifier: '3b9474be-2524-5d22-ade0-944bb03d7dc7',
      fieldMetadataUniversalIdentifier: '483e6513-221c-5944-954b-f82aaec3d88e',
      position: 40,
      isVisible: false,
      size: 140,
    },
    {
      universalIdentifier: '8f76544b-d6f0-59c4-8228-3d62c780d459',
      fieldMetadataUniversalIdentifier: '333d3eb1-cd91-5200-ac07-4c1abbb096e5',
      position: 0,
      isVisible: true,
      size: 240,
    },
    {
      universalIdentifier: '9a45ca2c-5695-58bf-8491-19d18cc0c954',
      fieldMetadataUniversalIdentifier: 'c1652345-8785-552b-975d-4b04344b2bec',
      position: 40,
      isVisible: false,
      size: 140,
    },
  ],
});
