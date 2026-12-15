import { defineView } from 'twenty-sdk/define';

import { MSG_F, OBJ, VIEW } from 'src/constants/ids';
import { relatedTableViewConfig, systemField } from 'src/views/related/related-table-view';

export default defineView(
  relatedTableViewConfig({
  id: VIEW.RT_COMPANY_MESSAGES,
  name: 'Comunicaciones SKAI de la cuenta',
  objectUniversalIdentifier: OBJ.SKAI_MESSAGE,
  icon: 'IconMessageCircle',
  filter: { id: 'ffdae306-ecf8-4137-b771-6268e3b9654f', field: MSG_F.COMPANY },
  columns: [
    { id: '6a5ac9f1-f33e-448e-9bb0-8a6a6c0fdc75', field: systemField(OBJ.SKAI_MESSAGE, 'name'), size: 220 },
    { id: '10c57c1d-7a32-4497-831d-177122749388', field: MSG_F.CHANNEL, size: 110 },
    { id: 'eed17f04-6a06-44df-af8c-4128ef1e3516', field: MSG_F.STATUS, size: 130 },
    { id: '753d5487-c894-4b87-8e02-53f37bb6810f', field: MSG_F.PERSON, size: 170 },
    { id: '1bd3bbc1-d6ca-472e-9857-b8e5ab7344f7', field: MSG_F.TICKET, size: 160 },
    { id: 'db92cbf3-f982-4434-a8ce-bac076eabe40', field: systemField(OBJ.SKAI_MESSAGE, 'createdAt'), size: 140 },
  ],
  }),
);
