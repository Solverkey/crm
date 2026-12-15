import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '6012c4f1-b130-4e87-889a-956228ed4c28',
  name: 'Sedes del grupo (Grupo empresarial)',
  objectUniversalIdentifier: '6730dd0d-3cde-45bd-a928-c643485ccdf0',
  type: ViewType.TABLE_WIDGET,
  icon: 'IconMapPin',
  position: 0,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '4deaecc0-1e5e-4f4f-9473-68b0386007fc',
      fieldMetadataUniversalIdentifier: '4ae6644b-9453-4540-b960-8f1dc10836f7',
      position: 2,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '767fda7b-a4ca-414e-967a-781698eed2c7',
      fieldMetadataUniversalIdentifier: 'e88fb6bf-e3e7-5836-8182-2d5b965da407',
      position: 0,
      isVisible: true,
      size: 245,
    },
    {
      universalIdentifier: '89831ce4-d573-4390-ab47-462eb18c5cc8',
      fieldMetadataUniversalIdentifier: '5e0acc0e-99ea-47a8-9f0a-229f65d44568',
      position: 5,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'b4ca3b8b-cad2-4378-af7b-4bf7733ad7aa',
      fieldMetadataUniversalIdentifier: '0a0b09bb-626b-4b1d-ac29-a31d2cbfe1f5',
      position: 4,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'ce76cfc9-bdfe-480f-92c8-a611085721a2',
      fieldMetadataUniversalIdentifier: '82b05b32-d573-4ccb-bc7f-92d17541bdd9',
      position: 1,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: 'ce8c5d5e-c2c8-416f-a27d-9f074e481516',
      fieldMetadataUniversalIdentifier: '851c58ff-012f-4cb0-8fa3-5b374aacafaa',
      position: 6,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: 'f225b21e-8049-405d-8a24-005148d07e1d',
      fieldMetadataUniversalIdentifier: '68d54a69-3d62-4121-9d7c-066bcc2c7d86',
      position: 3,
      isVisible: true,
      size: 155,
    },
  ],
  filters: [
    {
      universalIdentifier: '5e95a162-2019-407a-bb21-bb998fd94819',
      fieldMetadataUniversalIdentifier: '82aedee2-d409-4582-b035-b9910c150571',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
    },
  ],
});
