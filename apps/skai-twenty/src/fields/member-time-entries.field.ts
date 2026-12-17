import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { OBJ, REV, TIME_F } from 'src/constants/ids';

export default defineField({
  universalIdentifier: REV.MEMBER_TIME_ENTRIES,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier,
  type: FieldType.RELATION,
  name: 'timeEntries',
  label: 'Imputaciones de horas',
  icon: 'IconClockPlay',
  relationTargetObjectMetadataUniversalIdentifier: OBJ.TIME_ENTRY,
  relationTargetFieldMetadataUniversalIdentifier: TIME_F.TECHNICIAN,
  universalSettings: { relationType: RelationType.ONE_TO_MANY },
});
