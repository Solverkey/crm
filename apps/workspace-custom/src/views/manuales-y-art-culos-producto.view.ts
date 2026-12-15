import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '16b5b076-f278-4991-8ce2-59b79b31dd49',
  name: 'Manuales y artículos (Producto)',
  objectUniversalIdentifier: '4760900c-c04e-45de-af1d-b8b2d174a596',
  type: ViewType.TABLE_WIDGET,
  icon: 'IconBook',
  position: 0,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '272ad891-68fb-48c6-87c1-2ca22428800f',
      fieldMetadataUniversalIdentifier: '999f6a1b-a51d-4864-81bb-df7757b22073',
      position: 3,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '2da120ff-4b4b-4d3c-8827-9505b3488c8d',
      fieldMetadataUniversalIdentifier: '07ff2849-918e-4cac-b392-6f4a0b97a77d',
      position: 4,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '3abc3a3f-7a75-43f4-8dcc-1f2e109506f4',
      fieldMetadataUniversalIdentifier: '29645125-512d-4fd3-b4d6-49cffb4f77dc',
      position: 2,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '7703dded-aedd-425f-892e-46299f23f2a9',
      fieldMetadataUniversalIdentifier: 'f241eadc-fbbe-43de-94b4-dc402ba1a091',
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '84689c08-7afb-4de8-b4f6-ce871cb499f4',
      fieldMetadataUniversalIdentifier: '35568ba6-cb32-4603-9be4-6735c7f99431',
      position: 6,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'bfcb0b7c-a99c-4a70-90cb-dfdcf479ff41',
      fieldMetadataUniversalIdentifier: '04c5bcd1-c419-50c6-92dd-1a5cd947c700',
      position: 0,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'ce9a175f-9b7e-4f29-9d00-c13274cee417',
      fieldMetadataUniversalIdentifier: '81dba86f-e732-40d6-b500-a0a5d0e81809',
      position: 5,
      isVisible: true,
      size: 180,
    },
  ],
  filters: [
    {
      universalIdentifier: 'a7a6145b-ad43-43bd-aca4-f3b4c694cb34',
      fieldMetadataUniversalIdentifier: 'e999d818-61bc-4983-9abf-8009bd0394a8',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
    },
  ],
});
