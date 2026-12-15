import { defineView } from 'twenty-sdk/define';

import { OBJ, TICKET_F, VIEW } from 'src/constants/ids';
import { relatedTableViewConfig, systemField } from 'src/views/related/related-table-view';

export default defineView(
  relatedTableViewConfig({
  id: VIEW.RT_ASSET_TICKETS,
  name: 'Tickets del activo',
  objectUniversalIdentifier: OBJ.TICKET,
  icon: 'IconTicket',
  filter: { id: '2a2335dc-2efa-458c-9329-70b6b69e54e6', field: TICKET_F.ASSET },
  columns: [
    { id: '7c3ef651-0996-4163-9d44-4e823a2c574d', field: systemField(OBJ.TICKET, 'name'), size: 240 },
    { id: 'c73dfd2e-ff30-442e-a467-f6de13caf87f', field: TICKET_F.REFERENCE, size: 110 },
    { id: '93b7aa5e-6168-41e4-9e42-04cefc0808d9', field: TICKET_F.STATUS, size: 120 },
    { id: '35de3e45-2b7a-4c3f-b9a9-54572593612a', field: TICKET_F.PRIORITY, size: 110 },
    { id: '348109a7-ea09-4e33-88f9-e75262a633e7', field: TICKET_F.PERSON, size: 170 },
    { id: 'f6924500-eced-4d4e-9627-b63442c0db30', field: systemField(OBJ.TICKET, 'createdAt'), size: 140 },
  ],
  }),
);
