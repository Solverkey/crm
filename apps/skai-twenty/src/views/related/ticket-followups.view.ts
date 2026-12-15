import { defineView } from 'twenty-sdk/define';

import { FOLLOWUP_F, OBJ, VIEW } from 'src/constants/ids';
import { relatedTableViewConfig, systemField } from 'src/views/related/related-table-view';

export default defineView(
  relatedTableViewConfig({
  id: VIEW.RT_TICKET_FOLLOWUPS,
  name: 'Seguimientos del ticket',
  objectUniversalIdentifier: OBJ.FOLLOWUP,
  icon: 'IconMessages',
  filter: { id: '3fad5409-513d-4b09-946f-b3d716b0f9ef', field: FOLLOWUP_F.TICKET },
  columns: [
    { id: 'bc0e32e0-2c71-49bb-a3ef-8227ec8cd17c', field: systemField(OBJ.FOLLOWUP, 'name'), size: 200 },
    { id: '32c5c5c5-0342-423e-ad78-54874921665d', field: FOLLOWUP_F.KIND, size: 130 },
    { id: '3a3138db-d735-43de-bca7-72d8699b8db1', field: FOLLOWUP_F.SOURCE, size: 120 },
    { id: '2ecf188d-6a87-4421-892f-a4cb28454ac6', field: FOLLOWUP_F.BODY, size: 380 },
    { id: 'cd541035-d816-4c11-841d-02cf28ddc0f4', field: systemField(OBJ.FOLLOWUP, 'createdAt'), size: 140 },
  ],
  }),
);
