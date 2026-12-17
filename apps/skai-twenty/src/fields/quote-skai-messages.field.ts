import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

import { MSG_F, OBJ, REV } from 'src/constants/ids';
import { QUOTE_OBJECT_UNIVERSAL_IDENTIFIER } from 'src/constants/workspace-objects';

// Comunicaciones SKAI escritas desde la pestaña «SKAI» de los presupuestos.
export default defineField({
  universalIdentifier: REV.QUOTE_SKAI_MESSAGES,
  objectUniversalIdentifier: QUOTE_OBJECT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'skaiMessages',
  label: 'Comunicaciones SKAI',
  icon: 'IconSend',
  relationTargetObjectMetadataUniversalIdentifier: OBJ.SKAI_MESSAGE,
  relationTargetFieldMetadataUniversalIdentifier: MSG_F.QUOTE,
  universalSettings: { relationType: RelationType.ONE_TO_MANY },
});
