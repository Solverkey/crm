import { defineView } from 'twenty-sdk/define';

import { MSG_F, OBJ, VIEW } from 'src/constants/ids';
import { relatedTableViewConfig, systemField } from 'src/views/related/related-table-view';

export default defineView(
  relatedTableViewConfig({
  id: VIEW.RT_TICKET_MESSAGES,
  name: 'Comunicaciones SKAI del ticket',
  objectUniversalIdentifier: OBJ.SKAI_MESSAGE,
  icon: 'IconMessageCircle',
  filter: { id: '88b5e05b-185f-49e0-a5e4-fd48ba72e8ee', field: MSG_F.TICKET },
  columns: [
    { id: 'b1d78061-94de-4008-8af0-ebb887c6002a', field: systemField(OBJ.SKAI_MESSAGE, 'name'), size: 220 },
    { id: '42dc42a1-5c9d-47be-b267-5949b4312ec2', field: MSG_F.CHANNEL, size: 110 },
    { id: '3e8b15c8-8dfb-4e02-bd74-7697bb80025d', field: MSG_F.STATUS, size: 130 },
    { id: '3a11c534-eb8f-498c-b817-5542a84becaf', field: MSG_F.PURPOSE, size: 140 },
    { id: 'efb7a708-55e4-4651-8ab8-becad9793360', field: systemField(OBJ.SKAI_MESSAGE, 'createdAt'), size: 140 },
  ],
  }),
);
