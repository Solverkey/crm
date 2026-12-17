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
  universalIdentifier: VIEW.TICKETS_KANBAN,
  name: 'Tablero de tickets',
  objectUniversalIdentifier: OBJ.TICKET,
  icon: 'IconLayoutKanban',
  position: 2,
  type: ViewType.KANBAN,
  mainGroupByFieldMetadataUniversalIdentifier: TICKET_F.STATUS,
  fields: [
    {
      universalIdentifier: '38df8063-3bf8-4c2f-9859-ad2f545063a8',
      fieldMetadataUniversalIdentifier: systemField(OBJ.TICKET, 'name'),
      position: 0,
      isVisible: true,
      size: 200,
    },
    {
      universalIdentifier: 'a8e40b04-dcea-4778-83fb-035af4ce6c06',
      fieldMetadataUniversalIdentifier: TICKET_F.REFERENCE,
      position: 1,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: '995e2480-55a0-4a9c-b04b-9ce38dd30bed',
      fieldMetadataUniversalIdentifier: TICKET_F.PRIORITY,
      position: 2,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: 'a0ba6b5e-38b8-4212-bbf8-81498ebb9f5e',
      fieldMetadataUniversalIdentifier: TICKET_F.SLA_STATUS,
      position: 3,
      isVisible: true,
      size: 110,
    },
    {
      universalIdentifier: '2fa81100-c8ed-4da6-b0a6-1705f4ce9d29',
      fieldMetadataUniversalIdentifier: TICKET_F.COMPANY,
      position: 4,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: 'cbea217e-c8df-405d-813b-d8d5d3c00d95',
      fieldMetadataUniversalIdentifier: TICKET_F.ASSIGNEE,
      position: 5,
      isVisible: true,
      size: 150,
    },
  ],
  // Abiertos, más los resueltos o cerrados en los últimos 30 días y los
  // cancelados que se tocaron en ese plazo. Los anteriores se buscan en
  // «Todos los tickets».
  filterGroups: [
    {
      universalIdentifier: '4d4961df-5444-44d7-b7b4-39e2a31f185a',
      logicalOperator: ViewFilterGroupLogicalOperator.OR,
    },
    {
      universalIdentifier: '60730bd9-ad12-4366-8904-db2632292400',
      logicalOperator: ViewFilterGroupLogicalOperator.AND,
      parentViewFilterGroupUniversalIdentifier: '4d4961df-5444-44d7-b7b4-39e2a31f185a',
      positionInViewFilterGroup: 2,
    },
  ],
  filters: [
    {
      universalIdentifier: '0e6c0ae9-efca-436c-b9ba-c15e61820741',
      fieldMetadataUniversalIdentifier: TICKET_F.STATUS,
      operand: ViewFilterOperand.IS,
      value: ["NEW", "ASSIGNED", "IN_PROGRESS", "WAITING_CUSTOMER", "WAITING_THIRD_PARTY"],
      viewFilterGroupUniversalIdentifier: '4d4961df-5444-44d7-b7b4-39e2a31f185a',
      positionInViewFilterGroup: 0,
    },
    {
      universalIdentifier: 'aead771d-825a-40b8-87cf-f2b1cb9e312c',
      fieldMetadataUniversalIdentifier: TICKET_F.RESOLVED_AT,
      operand: ViewFilterOperand.IS_RELATIVE,
      value: 'PAST_30_DAY',
      viewFilterGroupUniversalIdentifier: '4d4961df-5444-44d7-b7b4-39e2a31f185a',
      positionInViewFilterGroup: 1,
    },
    {
      universalIdentifier: '2137b499-7e38-43ce-8cdb-80f0d4f427a8',
      fieldMetadataUniversalIdentifier: TICKET_F.STATUS,
      operand: ViewFilterOperand.IS,
      value: ['CANCELLED'],
      viewFilterGroupUniversalIdentifier: '60730bd9-ad12-4366-8904-db2632292400',
      positionInViewFilterGroup: 0,
    },
    {
      universalIdentifier: '6966b070-82d4-459a-a57d-eebb33651620',
      fieldMetadataUniversalIdentifier: systemField(OBJ.TICKET, 'updatedAt'),
      operand: ViewFilterOperand.IS_RELATIVE,
      value: 'PAST_30_DAY',
      viewFilterGroupUniversalIdentifier: '60730bd9-ad12-4366-8904-db2632292400',
      positionInViewFilterGroup: 1,
    },
  ],
});
