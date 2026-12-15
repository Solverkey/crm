import { defineView } from 'twenty-sdk/define';

import { OBJ, TICKET_F, VIEW } from 'src/constants/ids';
import { relatedTableViewConfig, systemField } from 'src/views/related/related-table-view';

export default defineView(
  relatedTableViewConfig({
  id: VIEW.RT_KB_TICKETS,
  name: 'Tickets resueltos con el artículo',
  objectUniversalIdentifier: OBJ.TICKET,
  icon: 'IconTicket',
  filter: { id: '104ad4c2-5623-44c6-8380-057b43e6cc33', field: TICKET_F.KB_ARTICLE },
  columns: [
    { id: '57966ff5-35db-44f0-b8ad-122f62398161', field: systemField(OBJ.TICKET, 'name'), size: 240 },
    { id: 'b8ad619c-b7b2-41eb-b1a1-aae6f417a01d', field: TICKET_F.REFERENCE, size: 110 },
    { id: '3ed8e295-84c7-4ff1-a15d-3e87d6d4d29b', field: TICKET_F.STATUS, size: 120 },
    { id: '30cddc07-c13b-4404-a821-0e36f848f9a4', field: TICKET_F.COMPANY, size: 170 },
    { id: '9986f0b4-816d-44e3-bf51-718d9e351248', field: TICKET_F.RESOLVED_AT, size: 140 },
  ],
  }),
);
