import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '84f99f25-f518-4ca3-b6f2-5cf036c5fee5',
  name: 'Recepción · Contactos',
  objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
  type: ViewType.TABLE,
  icon: 'IconTable',
  position: 8,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '3210e183-3e07-47af-b97f-526d9a302d38',
      fieldMetadataUniversalIdentifier: '20202020-3c51-43fa-8b6e-af39e29368ab',
      position: 4,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: '3c484057-902d-49a2-b8b1-f48929b8e4c7',
      fieldMetadataUniversalIdentifier: '20202020-b0d0-415a-bef9-640a26dacd9b',
      position: 5,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: '5a62558e-8e86-4bf9-8e79-832c963026da',
      fieldMetadataUniversalIdentifier: '20202020-e2f3-448e-b34c-2d625f0025fd',
      position: 1,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: '7ae901d7-590a-4f31-88f0-02d6884fb8d3',
      fieldMetadataUniversalIdentifier: '4a6ea8d1-597b-4b32-9f84-fe194b1950f9',
      position: 2,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: 'cf989e91-f16d-49a7-91d8-d568b8901141',
      fieldMetadataUniversalIdentifier: '20202020-0638-448e-8825-439134618022',
      position: 3,
      isVisible: true,
      size: 165,
    },
    {
      universalIdentifier: 'dc590c2c-c9f2-4482-8bab-4c0a958df955',
      fieldMetadataUniversalIdentifier: '20202020-3875-44d5-8c33-a6239011cab8',
      position: 0,
      isVisible: true,
      size: 240,
    },
  ],
});
