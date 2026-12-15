import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { OBJ, REV, TICKET_F } from 'src/constants/ids';

export default defineField({
  universalIdentifier: REV.MEMBER_RESOLVED_TICKETS,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier,
  type: FieldType.RELATION,
  name: 'resolvedTickets',
  label: 'Tickets resueltos',
  icon: 'IconLifebuoy',
  relationTargetObjectMetadataUniversalIdentifier: OBJ.TICKET,
  relationTargetFieldMetadataUniversalIdentifier: TICKET_F.RESOLVED_BY,
  universalSettings: { relationType: RelationType.ONE_TO_MANY },
});
