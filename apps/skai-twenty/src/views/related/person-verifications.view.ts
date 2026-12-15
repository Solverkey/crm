import { defineView } from 'twenty-sdk/define';

import { OBJ, VERIF_F, VIEW } from 'src/constants/ids';
import { relatedTableViewConfig, systemField } from 'src/views/related/related-table-view';

export default defineView(
  relatedTableViewConfig({
  id: VIEW.RT_PERSON_VERIFICATIONS,
  name: 'Verificaciones del contacto',
  objectUniversalIdentifier: OBJ.IDENTITY_VERIFICATION,
  icon: 'IconShieldCheck',
  filter: { id: '4751cc6c-7271-4851-b80c-90c2084a3232', field: VERIF_F.PERSON },
  columns: [
    { id: 'e0e5c3c8-a8e0-4129-9a6e-a7ba979fd27f', field: systemField(OBJ.IDENTITY_VERIFICATION, 'name'), size: 220 },
    { id: '107bc887-cc0e-425c-b21c-5c204b63f63a', field: VERIF_F.STATUS, size: 130 },
    { id: 'a5c000a2-ffc8-4709-b482-f46145fd83b8', field: VERIF_F.METHOD, size: 150 },
    { id: '04a3e828-b6b1-4692-805b-2657fca3f796', field: VERIF_F.CHANNEL, size: 110 },
    { id: '91f4d59d-fb27-45f1-a343-18dbe88e99ed', field: systemField(OBJ.IDENTITY_VERIFICATION, 'createdAt'), size: 140 },
  ],
  }),
);
