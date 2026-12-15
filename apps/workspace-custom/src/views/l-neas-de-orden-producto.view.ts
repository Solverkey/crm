import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'a757b37b-af9d-4f3a-b917-15936c99da53',
  name: 'Líneas de orden (Producto)',
  objectUniversalIdentifier: '2d0d231a-049d-4e26-ba7f-fcfc3c4c5bcc',
  type: ViewType.TABLE_WIDGET,
  icon: 'IconListDetails',
  position: 0,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '15248428-91d9-4cc9-bb96-4e308bc6f790',
      fieldMetadataUniversalIdentifier: '00908d1e-3c5e-451d-b271-0a6eeb072995',
      position: 2,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '3a027d4c-da55-4915-a14e-3dc2ad32b880',
      fieldMetadataUniversalIdentifier: 'b4d277b7-90a3-4f1f-8c99-77520fe67c70',
      position: 3,
      isVisible: true,
      size: 125,
    },
    {
      universalIdentifier: '50d50d7e-c7a7-4a9b-aea0-fbeabb8cd49f',
      fieldMetadataUniversalIdentifier: 'bfd8dc56-5a3c-4f30-bbf8-e48d0d019642',
      position: 5,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '7e7d5b48-c687-491d-801f-73a491b27802',
      fieldMetadataUniversalIdentifier: 'eddfbb8f-6a79-477e-b029-b0ed87912798',
      position: 1,
      isVisible: true,
      size: 125,
    },
    {
      universalIdentifier: '97bfcfc3-9e2d-4f35-a5ae-6d0a81ae46c0',
      fieldMetadataUniversalIdentifier: '346c9839-6656-44cc-bf12-6a1436370848',
      position: 4,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: 'b606123d-c108-471b-b262-c2e3af251717',
      fieldMetadataUniversalIdentifier: '333d3eb1-cd91-5200-ac07-4c1abbb096e5',
      position: 0,
      isVisible: true,
      size: 245,
    },
    {
      universalIdentifier: 'c2b87e63-8dc9-4fdd-b4d8-b8aa03d2051e',
      fieldMetadataUniversalIdentifier: '3c946b3c-3db4-4ce8-990e-5b443ae6d349',
      position: 6,
      isVisible: true,
      size: 215,
    },
  ],
  filters: [
    {
      universalIdentifier: 'dedf4987-c892-43b7-be66-371e1f01ac98',
      fieldMetadataUniversalIdentifier: '8a625ae4-a042-41a5-99af-ddc2080c5103',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
    },
  ],
});
