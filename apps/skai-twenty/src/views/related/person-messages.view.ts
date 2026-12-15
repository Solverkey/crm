import { defineView } from 'twenty-sdk/define';

import { MSG_F, OBJ, VIEW } from 'src/constants/ids';
import { relatedTableViewConfig, systemField } from 'src/views/related/related-table-view';

export default defineView(
  relatedTableViewConfig({
  id: VIEW.RT_PERSON_MESSAGES,
  name: 'Comunicaciones SKAI del contacto',
  objectUniversalIdentifier: OBJ.SKAI_MESSAGE,
  icon: 'IconMessageCircle',
  filter: { id: '7ae50d25-1782-403e-a566-2ec5e84a6433', field: MSG_F.PERSON },
  columns: [
    { id: 'f953d2fe-58b2-4dd6-ad3c-6cdb8dee9c52', field: systemField(OBJ.SKAI_MESSAGE, 'name'), size: 220 },
    { id: 'c07ef12f-9905-4ddc-8c6d-b3ab55ebd809', field: MSG_F.CHANNEL, size: 110 },
    { id: '946a3338-a8da-4295-a2d9-88f43b12c2d1', field: MSG_F.STATUS, size: 130 },
    { id: '4d4e585f-9daf-47c9-bd7f-077b8fa8bc3e', field: MSG_F.PURPOSE, size: 140 },
    { id: 'ae9f7c8b-934c-422b-895b-9d85d155dd72', field: MSG_F.TICKET, size: 160 },
    { id: '823cb175-90b0-4234-a40b-939d532c1233', field: systemField(OBJ.SKAI_MESSAGE, 'createdAt'), size: 140 },
  ],
  }),
);
