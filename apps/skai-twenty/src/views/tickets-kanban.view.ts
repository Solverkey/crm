import {
  defineView,
  getFieldUniversalIdentifier,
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
});
