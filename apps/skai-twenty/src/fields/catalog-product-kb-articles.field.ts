import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

import { KB_F, OBJ, REV } from 'src/constants/ids';
import { CATALOG_PRODUCT_OBJECT_UNIVERSAL_IDENTIFIER } from 'src/constants/workspace-objects';

export default defineField({
  universalIdentifier: REV.PRODUCT_KB_ARTICLES,
  objectUniversalIdentifier: CATALOG_PRODUCT_OBJECT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'kbArticles',
  label: 'Manuales y artículos',
  icon: 'IconBook',
  relationTargetObjectMetadataUniversalIdentifier: OBJ.KB_ARTICLE,
  relationTargetFieldMetadataUniversalIdentifier: KB_F.PRODUCT,
  universalSettings: { relationType: RelationType.ONE_TO_MANY },
});
