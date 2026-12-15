import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '96bb8df6-f918-40f6-99fb-ee7c2c981118',
  name: 'Llamadas (Contacto)',
  objectUniversalIdentifier: '22478f00-e7e3-44ce-83fb-cead91c0140f',
  type: ViewType.TABLE_WIDGET,
  icon: 'IconPhone',
  position: 0,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '30e3ed29-15ab-4ffe-adb9-eb016041fec8',
      fieldMetadataUniversalIdentifier: '108c4ab0-5818-448a-b565-e978bf23ad00',
      position: 6,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '4d92c82d-d88f-408f-a789-dd733cdb2f9c',
      fieldMetadataUniversalIdentifier: '3ad5405b-8b79-46ee-b557-4534659b1da1',
      position: 1,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '6eb578d6-82d6-4d7e-ba90-17c7a5989713',
      fieldMetadataUniversalIdentifier: '70ef685d-3bd1-51a1-8f37-a7402cb766cd',
      position: 0,
      isVisible: true,
      size: 245,
    },
    {
      universalIdentifier: '882d5176-e57d-4d45-9e21-28fa6220a155',
      fieldMetadataUniversalIdentifier: '40176d44-61e0-4269-93bb-82cf976a4935',
      position: 2,
      isVisible: true,
      size: 125,
    },
    {
      universalIdentifier: '8e718f86-887f-425a-bdd0-4862da7e162e',
      fieldMetadataUniversalIdentifier: '2df02461-5d37-422f-b051-d249127577c0',
      position: 4,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: 'e2961786-62f1-47a3-82a0-b62e9f784d3d',
      fieldMetadataUniversalIdentifier: '9b9af73a-8cf8-45ab-9d48-15b32430c4d8',
      position: 5,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'f77cac86-bb9d-462d-af79-7f8ca4dbae57',
      fieldMetadataUniversalIdentifier: 'b3b7b7ad-29dd-40ba-bc04-fef757d55d81',
      position: 3,
      isVisible: true,
      size: 125,
    },
  ],
  filters: [
    {
      universalIdentifier: 'a6ff2558-68e0-4185-9fb4-a9475ca1e603',
      fieldMetadataUniversalIdentifier: 'cd67e3d0-4f5d-4326-8eed-9b69c16317bb',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
    },
  ],
});
