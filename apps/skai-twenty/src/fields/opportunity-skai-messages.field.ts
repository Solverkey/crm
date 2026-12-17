import { defineField, FieldType, RelationType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';

import { MSG_F, OBJ, REV } from 'src/constants/ids';

// Comunicaciones SKAI escritas desde la pestaña «SKAI» de los tratos.
export default defineField({
  universalIdentifier: REV.OPPORTUNITY_SKAI_MESSAGES,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.opportunity.universalIdentifier,
  type: FieldType.RELATION,
  name: 'skaiMessages',
  label: 'Comunicaciones SKAI',
  icon: 'IconSend',
  relationTargetObjectMetadataUniversalIdentifier: OBJ.SKAI_MESSAGE,
  relationTargetFieldMetadataUniversalIdentifier: MSG_F.OPPORTUNITY,
  universalSettings: { relationType: RelationType.ONE_TO_MANY },
});
