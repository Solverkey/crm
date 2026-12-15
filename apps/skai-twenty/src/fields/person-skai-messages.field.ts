import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { MSG_F, OBJ, REV } from 'src/constants/ids';

export default defineField({
  universalIdentifier: REV.PERSON_SKAI_MESSAGES,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.RELATION,
  name: 'skaiMessages',
  label: 'Comunicaciones SKAI',
  icon: 'IconSend',
  relationTargetObjectMetadataUniversalIdentifier: OBJ.SKAI_MESSAGE,
  relationTargetFieldMetadataUniversalIdentifier: MSG_F.PERSON,
  universalSettings: { relationType: RelationType.ONE_TO_MANY },
});
