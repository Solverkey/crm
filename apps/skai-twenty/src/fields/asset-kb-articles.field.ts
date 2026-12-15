import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

import { KB_F, OBJ, REV } from 'src/constants/ids';
import { ASSET_OBJECT_UNIVERSAL_IDENTIFIER } from 'src/constants/workspace-objects';

export default defineField({
  universalIdentifier: REV.ASSET_KB_ARTICLES,
  objectUniversalIdentifier: ASSET_OBJECT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'kbArticles',
  label: 'Documentación',
  icon: 'IconBook',
  relationTargetObjectMetadataUniversalIdentifier: OBJ.KB_ARTICLE,
  relationTargetFieldMetadataUniversalIdentifier: KB_F.ASSET,
  universalSettings: { relationType: RelationType.ONE_TO_MANY },
});
