import { defineView } from 'twenty-sdk/define';

import { KB_F, OBJ, VIEW } from 'src/constants/ids';
import { relatedTableViewConfig, systemField } from 'src/views/related/related-table-view';

export default defineView(
  relatedTableViewConfig({
  id: VIEW.RT_ASSET_KB,
  name: 'Documentación del activo',
  objectUniversalIdentifier: OBJ.KB_ARTICLE,
  icon: 'IconBook',
  filter: { id: '38ddf421-0e61-4a1f-af4c-a8093f6c3e57', field: KB_F.ASSET },
  columns: [
    { id: '1c57453f-e5c7-4a01-a2b7-f27459e31844', field: systemField(OBJ.KB_ARTICLE, 'name'), size: 260 },
    { id: '9504bd10-cf25-4df7-9a85-8d033f445395', field: KB_F.ARTICLE_TYPE, size: 140 },
    { id: '2803641b-3023-4aaa-ad7b-547ecfa0ed3a', field: KB_F.STATUS, size: 120 },
    { id: '8e254e7d-8b2e-474d-b9cb-5fff099a708e', field: systemField(OBJ.KB_ARTICLE, 'updatedAt'), size: 140 },
  ],
  }),
);
