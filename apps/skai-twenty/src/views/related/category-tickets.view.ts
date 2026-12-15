import { defineView } from 'twenty-sdk/define';

import { OBJ, TICKET_F, VIEW } from 'src/constants/ids';
import { relatedTableViewConfig, systemField } from 'src/views/related/related-table-view';

export default defineView(
  relatedTableViewConfig({
  id: VIEW.RT_CATEGORY_TICKETS,
  name: 'Tickets de la categoría',
  objectUniversalIdentifier: OBJ.TICKET,
  icon: 'IconTicket',
  filter: { id: 'aac0fd48-6df7-4152-9489-ef21a2bb5fe6', field: TICKET_F.CATEGORY },
  columns: [
    { id: '1a724716-28ab-433e-92c3-9b714c66557d', field: systemField(OBJ.TICKET, 'name'), size: 240 },
    { id: '8d3703ab-e7ae-4a04-846e-a7bf1516b96b', field: TICKET_F.REFERENCE, size: 110 },
    { id: '6cd89599-11b4-4ab9-a987-4722af2278f9', field: TICKET_F.STATUS, size: 120 },
    { id: 'e6bef331-4bd8-4a03-b484-03d2a8cbf101', field: TICKET_F.PRIORITY, size: 110 },
    { id: 'e91f4fce-2879-492d-b948-64f735a9db45', field: TICKET_F.COMPANY, size: 170 },
    { id: '097cf496-14a6-4261-9a7b-9487f24612c4', field: systemField(OBJ.TICKET, 'createdAt'), size: 140 },
  ],
  }),
);
