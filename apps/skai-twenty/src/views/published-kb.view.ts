import {
  defineView,
  getFieldUniversalIdentifier,
  ViewFilterOperand,
  ViewSortDirection,
  ViewType,
} from 'twenty-sdk/define';

import { KB_F, OBJ, VIEW } from 'src/constants/ids';
import { APPLICATION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';

const systemField = (objectUniversalIdentifier: string, name: string) =>
  getFieldUniversalIdentifier({
    applicationUniversalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
    objectUniversalIdentifier,
    name,
  });

export default defineView({
  universalIdentifier: VIEW.PUBLISHED_KB,
  name: 'Artículos publicados',
  objectUniversalIdentifier: OBJ.KB_ARTICLE,
  icon: 'IconBook',
  position: 1,
  type: ViewType.TABLE,
  fields: [
    {
      universalIdentifier: 'ee034200-5842-4b30-a783-bd93347d2447',
      fieldMetadataUniversalIdentifier: systemField(OBJ.KB_ARTICLE, 'name'),
      position: 0,
      isVisible: true,
      size: 320,
    },
    {
      universalIdentifier: '8810381b-c0ec-44c8-988a-06e78eb948c6',
      fieldMetadataUniversalIdentifier: KB_F.CATEGORY,
      position: 1,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: '77f5557f-5b0f-481f-8c08-8152c413380b',
      fieldMetadataUniversalIdentifier: KB_F.VISIBILITY,
      position: 2,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: 'fbc8cf77-1274-4676-917f-d639589b53e8',
      fieldMetadataUniversalIdentifier: KB_F.COMPANY,
      position: 3,
      isVisible: true,
      size: 170,
    },
    {
      universalIdentifier: '211586c4-61ed-479d-8488-84fafdbafce3',
      fieldMetadataUniversalIdentifier: KB_F.USE_COUNT,
      position: 4,
      isVisible: true,
      size: 110,
    },
    {
      universalIdentifier: 'c12b003c-bd28-428b-8ab5-f80d30323cd7',
      fieldMetadataUniversalIdentifier: KB_F.KEYWORDS,
      position: 5,
      isVisible: true,
      size: 240,
    },
    {
      universalIdentifier: '92a8d8db-6aa8-44f4-9575-ee74c4823375',
      fieldMetadataUniversalIdentifier: KB_F.ARTICLE_TYPE,
      position: 6,
      isVisible: true,
      size: 150,
    },
  ],
  filters: [
    {
      universalIdentifier: 'e74b0d24-6f92-4193-afec-cc70bf0b2b54',
      fieldMetadataUniversalIdentifier: KB_F.STATUS,
      operand: ViewFilterOperand.IS,
      value: ["PUBLISHED"],
    },
  ],
});
