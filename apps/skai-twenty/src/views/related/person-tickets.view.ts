import { defineView } from 'twenty-sdk/define';

import { OBJ, TICKET_F, VIEW } from 'src/constants/ids';
import { relatedTableViewConfig, systemField } from 'src/views/related/related-table-view';

export default defineView(
  relatedTableViewConfig({
  id: VIEW.RT_PERSON_TICKETS,
  name: 'Tickets del contacto',
  objectUniversalIdentifier: OBJ.TICKET,
  icon: 'IconTicket',
  filter: { id: '897b94d4-b4b4-42ce-8c31-660d4c198202', field: TICKET_F.PERSON },
  columns: [
    { id: '395a6074-1b10-4e25-b099-962e84f6172c', field: systemField(OBJ.TICKET, 'name'), size: 240 },
    { id: 'e1a92fb9-951e-4447-ad7f-c47ae9ea2157', field: TICKET_F.REFERENCE, size: 110 },
    { id: '7f1e5263-d88c-4cc3-9bf5-d70d7ff8c63e', field: TICKET_F.STATUS, size: 120 },
    { id: '4688d8f7-4e92-4fda-abb7-134154242836', field: TICKET_F.PRIORITY, size: 110 },
    { id: '124c550c-d19f-4e1d-baa7-cfb12cf60282', field: TICKET_F.CATEGORY, size: 160 },
    { id: '180cd72e-0839-4f73-98a3-4b73c411f4f5', field: TICKET_F.ASSET, size: 170 },
    { id: '718da704-c804-4f57-bea3-d2b79e82b81c', field: systemField(OBJ.TICKET, 'createdAt'), size: 140 },
  ],
  }),
);
