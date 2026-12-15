import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: '63da7ed7-f03b-4a11-afc4-c54c9688c5e8',
  name: 'Contactos del grupo (Grupo empresarial)',
  objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
  type: ViewType.TABLE_WIDGET,
  icon: 'IconUser',
  position: 0,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '22fac601-c415-40b0-b7e9-2395af97ef05',
      fieldMetadataUniversalIdentifier: '20202020-0638-448e-8825-439134618022',
      position: 3,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '34f91bd6-655c-4752-9224-ab3afb5c539e',
      fieldMetadataUniversalIdentifier: '20202020-b0d0-415a-bef9-640a26dacd9b',
      position: 2,
      isVisible: true,
      size: 155,
    },
    {
      universalIdentifier: '3a63d078-14b6-4dbf-9b01-73b43977c922',
      fieldMetadataUniversalIdentifier: '20202020-3875-44d5-8c33-a6239011cab8',
      position: 0,
      isVisible: true,
      size: 245,
    },
    {
      universalIdentifier: '77cc7ae7-177e-4e43-bf0d-8ae30dcccb7b',
      fieldMetadataUniversalIdentifier: '4a6ea8d1-597b-4b32-9f84-fe194b1950f9',
      position: 5,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: 'a2a541bd-1627-4e15-ab90-c2ba6762b106',
      fieldMetadataUniversalIdentifier: '20202020-e2f3-448e-b34c-2d625f0025fd',
      position: 1,
      isVisible: true,
      size: 215,
    },
    {
      universalIdentifier: 'cb017e4b-43a8-49a1-8629-6e9bc8f74134',
      fieldMetadataUniversalIdentifier: '1a8442a2-7e02-4360-839c-cc489e507930',
      position: 6,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'ce0c0e2c-63cd-4aa8-b781-c3f36337753d',
      fieldMetadataUniversalIdentifier: '20202020-3c51-43fa-8b6e-af39e29368ab',
      position: 4,
      isVisible: true,
      size: 215,
    },
  ],
  filters: [
    {
      universalIdentifier: 'a24e119e-10bb-4c3c-8446-617586d7b045',
      fieldMetadataUniversalIdentifier: '8441137a-b00d-4246-940f-c4a631764cbf',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
    },
  ],
});
