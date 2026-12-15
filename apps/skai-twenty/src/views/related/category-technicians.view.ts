import { defineView } from 'twenty-sdk/define';

import { CAT_TECH_F, OBJ, VIEW } from 'src/constants/ids';
import { relatedTableViewConfig, systemField } from 'src/views/related/related-table-view';

export default defineView(
  relatedTableViewConfig({
  id: VIEW.RT_CATEGORY_TECHNICIANS,
  name: 'Técnicos de la categoría',
  objectUniversalIdentifier: OBJ.CATEGORY_TECHNICIAN,
  icon: 'IconUsers',
  filter: { id: '27edc5b2-399b-4cb4-b224-3e15a4bbb18b', field: CAT_TECH_F.CATEGORY },
  columns: [
    { id: '71f65ce4-f964-4ab6-968c-55d9e822684a', field: CAT_TECH_F.MEMBER, size: 240 },
    { id: 'b687fff2-a9d8-430e-990c-c7b3517f1e32', field: systemField(OBJ.CATEGORY_TECHNICIAN, 'createdAt'), size: 140 },
  ],
  }),
);
