import {
  defineView,
  getFieldUniversalIdentifier,
  ViewFilterGroupLogicalOperator,
  ViewFilterOperand,
  ViewSortDirection,
  ViewType,
} from 'twenty-sdk/define';

import { OBJ, TICKET_F, VIEW } from 'src/constants/ids';
import { APPLICATION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';

const systemField = (objectUniversalIdentifier: string, name: string) =>
  getFieldUniversalIdentifier({
    applicationUniversalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
    objectUniversalIdentifier,
    name,
  });

export default defineView({
  universalIdentifier: VIEW.OPEN_TICKETS,
  name: 'Tickets abiertos y recientes',
  objectUniversalIdentifier: OBJ.TICKET,
  icon: 'IconLifebuoy',
  position: 1,
  type: ViewType.TABLE,
  fields: [
    {
      universalIdentifier: '6d585535-00bf-4e3b-a833-1bb98108f58c',
      fieldMetadataUniversalIdentifier: TICKET_F.REFERENCE,
      position: 1,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: '78008c91-43fb-406d-b196-9ac93d46e242',
      fieldMetadataUniversalIdentifier: systemField(OBJ.TICKET, 'name'),
      position: 0,
      isVisible: true,
      size: 280,
    },
    {
      universalIdentifier: '52bebfb8-22ce-4557-b570-edb1088f20a1',
      fieldMetadataUniversalIdentifier: TICKET_F.STATUS,
      position: 2,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: 'f4ceef9b-e341-46f2-9cad-dde3eb338794',
      fieldMetadataUniversalIdentifier: TICKET_F.PRIORITY,
      position: 3,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: '3085d90c-98fc-4bd6-b622-4f291524ae2c',
      fieldMetadataUniversalIdentifier: TICKET_F.SLA_STATUS,
      position: 4,
      isVisible: true,
      size: 110,
    },
    {
      universalIdentifier: 'fed84a80-533c-4332-85f2-ac3553a7f906',
      fieldMetadataUniversalIdentifier: TICKET_F.COMPANY,
      position: 5,
      isVisible: true,
      size: 170,
    },
    {
      universalIdentifier: '7e06e2e1-7c28-4433-8be3-1121d83098e1',
      fieldMetadataUniversalIdentifier: TICKET_F.PERSON,
      position: 6,
      isVisible: true,
      size: 170,
    },
    {
      universalIdentifier: '495f6650-a787-4174-b227-536133952f04',
      fieldMetadataUniversalIdentifier: TICKET_F.ASSIGNEE,
      position: 7,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: 'fd694998-57d4-495b-a076-36190cb203dc',
      fieldMetadataUniversalIdentifier: TICKET_F.CATEGORY,
      position: 8,
      isVisible: true,
      size: 140,
    },
    {
      universalIdentifier: '48a70fba-30fe-45ac-81ac-87030d5578d2',
      fieldMetadataUniversalIdentifier: TICKET_F.SLA_RESOLUTION_DUE,
      position: 9,
      isVisible: true,
      size: 170,
    },
    {
      universalIdentifier: '46a628a7-1dc7-4a98-a33f-d67e628dfa8c',
      fieldMetadataUniversalIdentifier: TICKET_F.CHANNEL,
      position: 10,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: '64f71a36-70e3-4729-bb32-c9010da1f6b1',
      fieldMetadataUniversalIdentifier: systemField(OBJ.TICKET, 'createdAt'),
      position: 11,
      isVisible: true,
      size: 150,
    },
  ],
  // Abiertos, más los resueltos o cerrados en los últimos 30 días y los
  // cancelados que se tocaron en ese plazo. Los anteriores se buscan en
  // «Todos los tickets».
  filterGroups: [
    {
      universalIdentifier: 'f16191f4-aafb-4665-b342-dcdca560ab05',
      logicalOperator: ViewFilterGroupLogicalOperator.OR,
    },
    {
      universalIdentifier: '2827673e-46a4-462f-9549-9c5c784f3f73',
      logicalOperator: ViewFilterGroupLogicalOperator.AND,
      parentViewFilterGroupUniversalIdentifier: 'f16191f4-aafb-4665-b342-dcdca560ab05',
      positionInViewFilterGroup: 2,
    },
  ],
  filters: [
    {
      universalIdentifier: '5a783269-d5d4-404d-98f4-827bd325793e',
      fieldMetadataUniversalIdentifier: TICKET_F.STATUS,
      operand: ViewFilterOperand.IS,
      value: ["NEW", "ASSIGNED", "IN_PROGRESS", "WAITING_CUSTOMER", "WAITING_THIRD_PARTY"],
      viewFilterGroupUniversalIdentifier: 'f16191f4-aafb-4665-b342-dcdca560ab05',
      positionInViewFilterGroup: 0,
    },
    {
      universalIdentifier: '8887068e-c634-4fc4-b34d-c3808a4f09c6',
      fieldMetadataUniversalIdentifier: TICKET_F.RESOLVED_AT,
      operand: ViewFilterOperand.IS_RELATIVE,
      value: 'PAST_30_DAY',
      viewFilterGroupUniversalIdentifier: 'f16191f4-aafb-4665-b342-dcdca560ab05',
      positionInViewFilterGroup: 1,
    },
    {
      universalIdentifier: '5813e333-2560-4500-9f5a-719aafbbe423',
      fieldMetadataUniversalIdentifier: TICKET_F.STATUS,
      operand: ViewFilterOperand.IS,
      value: ['CANCELLED'],
      viewFilterGroupUniversalIdentifier: '2827673e-46a4-462f-9549-9c5c784f3f73',
      positionInViewFilterGroup: 0,
    },
    {
      universalIdentifier: '6d70d12f-7b04-4b07-bfd9-83c98cddb636',
      fieldMetadataUniversalIdentifier: systemField(OBJ.TICKET, 'updatedAt'),
      operand: ViewFilterOperand.IS_RELATIVE,
      value: 'PAST_30_DAY',
      viewFilterGroupUniversalIdentifier: '2827673e-46a4-462f-9549-9c5c784f3f73',
      positionInViewFilterGroup: 1,
    },
  ],
  sorts: [
    {
      universalIdentifier: '813cda22-ccd1-4fd4-864e-876383e6e97f',
      fieldMetadataUniversalIdentifier: TICKET_F.SLA_RESOLUTION_DUE,
      direction: ViewSortDirection.ASC,
    },
  ],
});
