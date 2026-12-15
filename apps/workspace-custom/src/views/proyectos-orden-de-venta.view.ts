import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'ffd62c16-27f8-4fbb-a293-abfff6857173',
  name: 'Proyectos (Orden de venta)',
  objectUniversalIdentifier: 'd50fb14f-8cf1-4c76-8d06-011a07257840',
  type: ViewType.TABLE_WIDGET,
  icon: 'IconBriefcase',
  position: 0,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '31723ec0-8590-4765-a6b9-8f8f45d9bb1d',
      fieldMetadataUniversalIdentifier: '7a2b280f-c093-4912-aa25-ada0536121ec',
      position: 2,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '341937f0-49ae-4f06-9b48-35cdb710ad68',
      fieldMetadataUniversalIdentifier: 'c456dd63-2997-448f-9e0a-405edecddb65',
      position: 5,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: '647a0861-cf81-43fb-9e55-a78bd876c393',
      fieldMetadataUniversalIdentifier: '9bfbe36b-856f-5f5e-92e7-a9c7c5c59ee6',
      position: 0,
      isVisible: true,
      size: 245,
    },
    {
      universalIdentifier: 'cfcb2c3c-2ea6-4c3e-90ff-04bbefa53d4b',
      fieldMetadataUniversalIdentifier: '399fe24a-c275-4777-a370-8177a9c10192',
      position: 4,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: 'e71dcc63-82ab-4bc2-9f7f-0a986aeef951',
      fieldMetadataUniversalIdentifier: '2bb30f43-53ca-4808-a2bd-47636e4122ff',
      position: 3,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'fea5bb15-8392-42e4-91cb-83866d302280',
      fieldMetadataUniversalIdentifier: '8a4ff282-3086-4342-9242-618ba12240ed',
      position: 1,
      isVisible: true,
      size: 125,
    },
  ],
  filters: [
    {
      universalIdentifier: '83f285b2-52f6-4a98-937e-f47b0c520938',
      fieldMetadataUniversalIdentifier: 'c990186a-f0d4-4f20-8e92-99f3bfdfbfe7',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
    },
  ],
});
