import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { KB_F, OBJ, REV } from 'src/constants/ids';

export default defineField({
  universalIdentifier: REV.COMPANY_KB_ARTICLES,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  type: FieldType.RELATION,
  name: 'kbArticles',
  label: 'Artículos de conocimiento',
  icon: 'IconBook',
  relationTargetObjectMetadataUniversalIdentifier: OBJ.KB_ARTICLE,
  relationTargetFieldMetadataUniversalIdentifier: KB_F.COMPANY,
  universalSettings: { relationType: RelationType.ONE_TO_MANY },
});
