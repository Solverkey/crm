import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'f9488889-068b-5276-9b23-d6b52e2b29c4',
  name: 'All Actividades',
  objectUniversalIdentifier: 'b39fee78-72a5-4061-b56b-8102727f47ea',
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
      universalIdentifier: '527053eb-fba5-5e18-b006-347c83dd44d1',
      fieldMetadataUniversalIdentifier: 'c10183a6-b3e3-5a00-ab49-ac749bccaddb',
      position: 4,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '6938984b-1a16-5ff0-81ff-8ca79e2215d9',
      fieldMetadataUniversalIdentifier: '401b86c8-2469-5c01-8271-4600322069bc',
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '94df3933-9e25-549a-80f4-24d2da888757',
      fieldMetadataUniversalIdentifier: 'f227ddac-c5ce-5f9e-8d45-08c0fa257533',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'dfb1fb9b-72cf-528d-851b-11fe36393900',
      fieldMetadataUniversalIdentifier: 'ed467708-d9a9-5bed-8286-1d0c620a2ad3',
      position: 2,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'eb7ea63a-125a-5826-b8d6-a198b2d2ac1d',
      fieldMetadataUniversalIdentifier: '99d9437a-c51b-5352-9572-197961aee882',
      position: 3,
      isVisible: true,
      size: 180,
    },
  ],
});
