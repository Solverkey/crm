import { defineView } from 'twenty-sdk/define';

import { KB_F, OBJ, VIEW } from 'src/constants/ids';
import { relatedTableViewConfig, systemField } from 'src/views/related/related-table-view';

export default defineView(
  relatedTableViewConfig({
  id: VIEW.RT_CATEGORY_KB,
  name: 'Artículos de la categoría',
  objectUniversalIdentifier: OBJ.KB_ARTICLE,
  icon: 'IconBook',
  filter: { id: '5f9b0143-a1d2-4928-836e-c706bd00a2f6', field: KB_F.CATEGORY },
  columns: [
    { id: '0462ab71-99e6-4a80-9717-39fc4b454cd1', field: systemField(OBJ.KB_ARTICLE, 'name'), size: 260 },
    { id: '97c1bd44-3353-468b-a391-596a7dc4ba44', field: KB_F.ARTICLE_TYPE, size: 140 },
    { id: 'f72ebf3a-f546-4a67-9bd9-500f937d9784', field: KB_F.STATUS, size: 120 },
    { id: '3ab2a204-c314-420d-b646-1d445db4014d', field: KB_F.COMPANY, size: 170 },
  ],
  }),
);
