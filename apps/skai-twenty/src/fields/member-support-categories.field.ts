import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { CAT_TECH_F, OBJ, REV } from 'src/constants/ids';

export default defineField({
  universalIdentifier: REV.MEMBER_CATEGORIES,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier,
  type: FieldType.RELATION,
  name: 'supportCategories',
  label: 'Categorías de soporte',
  icon: 'IconTags',
  relationTargetObjectMetadataUniversalIdentifier: OBJ.CATEGORY_TECHNICIAN,
  relationTargetFieldMetadataUniversalIdentifier: CAT_TECH_F.MEMBER,
  universalSettings: { relationType: RelationType.ONE_TO_MANY, junctionTargetFieldUniversalIdentifier: CAT_TECH_F.CATEGORY },
});
