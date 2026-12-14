import { defineView, ViewOpenRecordIn, ViewType } from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '6f167623-2952-5db0-809e-3920cd049f30',
  name: 'All Hitos de facturación',
  objectUniversalIdentifier: '28c125be-9e01-4135-9792-ee5405bfb012',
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
      universalIdentifier: '1a5768fd-5af1-5df2-b92b-3c96721d3e26',
      fieldMetadataUniversalIdentifier: '1011110e-e121-57a6-a2f3-6ae5461600e6',
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '5781a4a2-5e50-5c57-aae9-12d47913b1a0',
      fieldMetadataUniversalIdentifier: 'b1bdf086-52a0-56e0-b4df-d2e1e50b08cc',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '77cb6f4f-e651-57ca-bb0c-201868328cf3',
      fieldMetadataUniversalIdentifier: '165b81f3-a1d2-5e33-9bbe-1942c7335bf4',
      position: 3,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'b311c176-68a7-5b1a-9ceb-d3ead97025e4',
      fieldMetadataUniversalIdentifier: '2bdddbb3-ceda-5361-a963-0a61f1957b0e',
      position: 2,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'dbdd4932-9f6f-543d-847f-8da776cd4fa6',
      fieldMetadataUniversalIdentifier: 'cc0b62db-4b0f-5355-b971-d6849f39fda4',
      position: 4,
      isVisible: true,
      size: 180,
    },
  ],
});
