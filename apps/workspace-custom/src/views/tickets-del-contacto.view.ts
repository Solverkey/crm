import {
  defineView,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewSortDirection,
  ViewType,
} from 'twenty-sdk/define';

export default defineView({
  universalIdentifier: 'fe3a9b02-4bce-44cf-9947-3a8d25ecfe63',
  name: 'Tickets del contacto',
  objectUniversalIdentifier: '054ca417-babd-4928-a424-db29d73ed093',
  type: ViewType.TABLE_WIDGET,
  icon: 'IconTicket',
  position: 40,
  isCompact: false,
  openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
  shouldHideEmptyGroups: false,
  shouldDisplayGroupsAsTabs: false,
  groupLoadLimit: 8,
  fields: [
    {
      universalIdentifier: '00da850e-e595-4613-8c9c-5bb65ecad8a1',
      fieldMetadataUniversalIdentifier: 'e4507a11-caf5-58a2-bbe7-e3b7ff68c996',
      position: 3,
      isVisible: true,
      size: 164,
    },
    {
      universalIdentifier: '2fe0ea5a-9e0e-49c7-afa2-d0ee3fe9f05a',
      fieldMetadataUniversalIdentifier: '1dd0a253-f3be-4b58-b5b7-67c415fc7e99',
      position: 4,
      isVisible: true,
      size: 170,
    },
    {
      universalIdentifier: '501b4aa1-5a10-474c-9a26-9a18c0e58ecc',
      fieldMetadataUniversalIdentifier: '16b0f0eb-5ef2-44d5-a28a-82dbfd3b31a2',
      position: 7,
      isVisible: true,
      size: 175,
    },
    {
      universalIdentifier: '7c953e4b-f70c-496e-b220-ac5494f9aa3f',
      fieldMetadataUniversalIdentifier: 'f5d46522-c66b-44a8-ae74-69131e8c1013',
      position: 6,
      isVisible: true,
      size: 132,
    },
    {
      universalIdentifier: '7eb8dcf6-aed5-4325-a755-a63d2888866b',
      fieldMetadataUniversalIdentifier: 'b9892fd0-eef3-4870-8920-c40965768a05',
      position: 5,
      isVisible: true,
      size: 190,
    },
    {
      universalIdentifier: 'b56dbcdd-d215-4d87-b966-4359620a8965',
      fieldMetadataUniversalIdentifier: 'fc002eac-cc11-45c6-a015-b786e88a33b9',
      position: 2,
      isVisible: true,
      size: 116,
    },
    {
      universalIdentifier: 'e075e183-8b2a-456c-b6ca-87b544ab04b4',
      fieldMetadataUniversalIdentifier: '48993fc5-04b2-48eb-b67a-c791cf1a1d1c',
      position: 1,
      isVisible: true,
      size: 135,
    },
    {
      universalIdentifier: 'fa970af1-cf86-4a07-afb1-2757f2600c0e',
      fieldMetadataUniversalIdentifier: 'f54ee4e5-2833-5d97-a803-a0f38fdba243',
      position: 0,
      isVisible: true,
      size: 420,
    },
  ],
  filters: [
    {
      universalIdentifier: '813f6a55-378c-4a63-a594-0eeb55338964',
      fieldMetadataUniversalIdentifier: 'b0e02913-fb6f-4e5f-b655-a472a87d6260',
      operand: ViewFilterOperand.IS,
      value: '{"selectedRecordIds":[],"isCurrentRecordSelected":true}',
    },
  ],
  sorts: [
    {
      universalIdentifier: '6ac8e66f-d544-4688-9ac3-abddd778729f',
      fieldMetadataUniversalIdentifier: 'e4507a11-caf5-58a2-bbe7-e3b7ff68c996',
      direction: ViewSortDirection.DESC,
    },
  ],
});
