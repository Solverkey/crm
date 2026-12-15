import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'e1a1df17-1de1-4056-bd70-da9508890934',
  name: 'Cuentas del grupo (Grupo empresarial)',
  objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
  type: ViewType.TABLE_WIDGET,
  icon: 'IconBuildingSkyscraper',
  position: 0,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '10fcd80f-48ad-4dd9-97a0-5ceeedabd860',
      fieldMetadataUniversalIdentifier: '20202020-0c28-43d8-8ba5-3659924d3489',
      position: 3,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '7bf4f014-d2a0-4a1a-b5f4-3c385dd6974c',
      fieldMetadataUniversalIdentifier: '20202020-4d99-4e2e-a84c-4a27837b1ece',
      position: 0,
      isVisible: true,
      size: 245,
    },
    {
      universalIdentifier: '9fcf3d69-86a5-4925-b5bc-24c641a0b78d',
      fieldMetadataUniversalIdentifier: '20202020-95b8-4e10-9881-edb5d4765f9d',
      position: 2,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'acae9219-3fad-4705-b746-9df9fd704423',
      fieldMetadataUniversalIdentifier: '396be4fb-bb44-4602-8e1e-399b80b8062b',
      position: 6,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'b9de6354-b47f-425f-b65c-4d63a7f2dd75',
      fieldMetadataUniversalIdentifier: '5767ea80-178d-45b0-b708-ef9dabadd577',
      position: 1,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: 'd1a5f3a3-71a4-4e19-aea5-9bbacfd7b2c9',
      fieldMetadataUniversalIdentifier: '20202020-add3-4658-8e23-d70dccb6d0ec',
      position: 5,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'd1bf192a-b85f-4751-8e52-61044b4e49cc',
      fieldMetadataUniversalIdentifier: '20202020-3213-4ddf-9494-6422bcff8d7c',
      position: 4,
      isVisible: true,
      size: 155,
    },
  ],
  filters: [
    {
      universalIdentifier: '230ae24f-c5bf-4d39-8ff1-9bcf8af5e659',
      fieldMetadataUniversalIdentifier: '5ee17412-a2a4-47d6-a19c-cfdcb4f8628a',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
    },
  ],
});
