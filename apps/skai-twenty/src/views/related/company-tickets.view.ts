import { defineView } from 'twenty-sdk/define';

import { OBJ, TICKET_F, VIEW } from 'src/constants/ids';
import { relatedTableViewConfig, systemField } from 'src/views/related/related-table-view';

export default defineView(
  relatedTableViewConfig({
  id: VIEW.RT_COMPANY_TICKETS,
  name: 'Tickets de la cuenta',
  objectUniversalIdentifier: OBJ.TICKET,
  icon: 'IconTicket',
  filter: { id: '3b20b24c-3566-4da7-8dd9-5fc2f8746d11', field: TICKET_F.COMPANY },
  columns: [
    { id: '9fcf6dea-8f58-46d8-87b1-eec5b8e9bc59', field: systemField(OBJ.TICKET, 'name'), size: 240 },
    { id: 'b45087ba-1f60-4c83-8559-10ecc3b2b4d5', field: TICKET_F.REFERENCE, size: 110 },
    { id: 'fbd59912-ed09-474a-945d-bd9c0d0464a2', field: TICKET_F.STATUS, size: 120 },
    { id: 'cdc5010c-4f56-4a21-a5f8-6d821dc69755', field: TICKET_F.PRIORITY, size: 110 },
    { id: '6c66cebd-096e-4d5b-8792-a0be265b7f69', field: TICKET_F.PERSON, size: 170 },
    { id: '5fa06d93-0c9d-45a0-8635-856d5c3ab046', field: TICKET_F.ASSET, size: 170 },
    { id: 'd4f96231-7e90-43e9-9628-f2b0aba0db06', field: systemField(OBJ.TICKET, 'createdAt'), size: 140 },
  ],
  }),
);
