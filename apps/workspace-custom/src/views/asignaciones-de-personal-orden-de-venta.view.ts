import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'dcc974db-7996-4dce-ab51-55ce914d08ca',
  name: 'Asignaciones de personal (Orden de venta)',
  objectUniversalIdentifier: '5f2dd65c-98e5-43e2-89be-78e411cd3ba9',
  type: ViewType.TABLE_WIDGET,
  icon: 'IconUsers',
  position: 0,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '4e21792b-84a3-4d51-a691-0507eabd58fa',
      fieldMetadataUniversalIdentifier: 'f7647ce6-53ae-4f62-8842-0688cf61edb6',
      position: 3,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: '73339c02-728a-46a0-bb11-96535d97fff2',
      fieldMetadataUniversalIdentifier: '862742b4-0d33-4243-b03c-e4f01c0c6515',
      position: 1,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '9f67e964-ef58-484c-97b3-9c21c4c79fa2',
      fieldMetadataUniversalIdentifier: '880e82b0-bae2-4e7a-924a-a12adf48705f',
      position: 4,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: 'bb5b7abf-ed82-46e9-bb3b-e5b89b382619',
      fieldMetadataUniversalIdentifier: '594f5321-2e37-495c-b0f8-86cd44dcabe8',
      position: 2,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'cf827782-6101-4848-845a-0807c34b85fe',
      fieldMetadataUniversalIdentifier: '1ea24c61-4688-5629-a7a8-1adebc96afed',
      position: 0,
      isVisible: true,
      size: 245,
    },
  ],
  filters: [
    {
      universalIdentifier: 'b9fb190b-af89-488b-aa4f-89466882f877',
      fieldMetadataUniversalIdentifier: '90993237-35e1-4a3d-94fd-741504bc4927',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
    },
  ],
});
