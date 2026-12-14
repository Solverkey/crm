import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'c30669be-5063-53d0-94f1-ff49acbb1754',
  name: 'All Personal de las órdenes',
  objectUniversalIdentifier: '5f2dd65c-98e5-43e2-89be-78e411cd3ba9',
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
      universalIdentifier: '01e0d57d-5da2-5a6e-921d-b1c78419a610',
      fieldMetadataUniversalIdentifier: '0acf1b86-e869-542c-bdac-482a62a37370',
      position: 2,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '0b16e08f-0710-5ae7-a5ad-4a049a3ce1ef',
      fieldMetadataUniversalIdentifier: '1ea24c61-4688-5629-a7a8-1adebc96afed',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '497918f6-61ba-5574-af86-f8afc1d9b5a9',
      fieldMetadataUniversalIdentifier: 'a8978b22-52d5-55ea-98b0-654703e1bb20',
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'bb51f2b6-91c9-5500-aaa3-2a55fa4e871f',
      fieldMetadataUniversalIdentifier: '604958c9-3970-5514-a257-c38dae3a31d2',
      position: 4,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'e42eb823-a1d7-59e1-b318-58fb902ece3f',
      fieldMetadataUniversalIdentifier: 'f31e0672-daf1-52ae-ba05-fc7b92cc75de',
      position: 3,
      isVisible: true,
      size: 180,
    },
  ],
});
