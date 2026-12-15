import { defineView } from 'twenty-sdk/define';

import { KB_F, OBJ, VIEW } from 'src/constants/ids';
import { relatedTableViewConfig, systemField } from 'src/views/related/related-table-view';

export default defineView(
  relatedTableViewConfig({
  id: VIEW.RT_COMPANY_KB,
  name: 'Documentación de la cuenta',
  objectUniversalIdentifier: OBJ.KB_ARTICLE,
  icon: 'IconBook',
  filter: { id: '450eded7-df40-47d2-92bd-7f26df52f0ce', field: KB_F.COMPANY },
  columns: [
    { id: 'b12cca82-c11b-492d-b02f-9847e22f266a', field: systemField(OBJ.KB_ARTICLE, 'name'), size: 260 },
    { id: 'b5683eed-28c0-4230-959b-470c3aa52056', field: KB_F.ARTICLE_TYPE, size: 140 },
    { id: '9a3b2a77-4782-4f81-bebd-4caaeb825666', field: KB_F.STATUS, size: 120 },
    { id: '35fc7d69-820c-4f75-901c-f2173179760a', field: KB_F.ASSET, size: 170 },
    { id: '7afa326d-f3aa-4e1d-8a60-8371c61ea738', field: KB_F.PRODUCT, size: 170 },
    { id: '402546e8-079c-49ba-8558-cb070436e194', field: systemField(OBJ.KB_ARTICLE, 'updatedAt'), size: 140 },
  ],
  }),
);
