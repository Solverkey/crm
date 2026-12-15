import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '5d60e5cd-8086-4b28-8c0b-5a83d07b502c',
  name: 'Llamadas (Cuenta)',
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
      universalIdentifier: '62cb50ce-87b0-4c33-b0df-e2f84f0279d6',
      fieldMetadataUniversalIdentifier: '9b9af73a-8cf8-45ab-9d48-15b32430c4d8',
      position: 5,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '7292aba4-5ce8-467c-8461-6ddefbb466a7',
      fieldMetadataUniversalIdentifier: 'cd67e3d0-4f5d-4326-8eed-9b69c16317bb',
      position: 4,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: '89d1315f-bccb-4aa6-9de6-f4e8753590a7',
      fieldMetadataUniversalIdentifier: '70ef685d-3bd1-51a1-8f37-a7402cb766cd',
      position: 0,
      isVisible: true,
      size: 245,
    },
    {
      universalIdentifier: 'ab3ae0da-3241-4007-8405-4be954d81913',
      fieldMetadataUniversalIdentifier: '40176d44-61e0-4269-93bb-82cf976a4935',
      position: 2,
      isVisible: true,
      size: 125,
    },
    {
      universalIdentifier: 'ace6bd4e-cb85-4ccf-aafa-61aa7de5bdd9',
      fieldMetadataUniversalIdentifier: 'b3b7b7ad-29dd-40ba-bc04-fef757d55d81',
      position: 3,
      isVisible: true,
      size: 125,
    },
    {
      universalIdentifier: 'b6ce817c-fb6b-421a-b909-645f59f596b7',
      fieldMetadataUniversalIdentifier: '3ad5405b-8b79-46ee-b557-4534659b1da1',
      position: 1,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'fac564ba-1290-46cc-82fe-ce1a39072840',
      fieldMetadataUniversalIdentifier: '108c4ab0-5818-448a-b565-e978bf23ad00',
      position: 6,
      isVisible: true,
      size: 155,
    },
  ],
  filters: [
    {
      universalIdentifier: '64d2dc5d-9484-4228-91a1-eda829292889',
      fieldMetadataUniversalIdentifier: '2df02461-5d37-422f-b051-d249127577c0',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
    },
  ],
});
