import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { OBJ, REV, TICKET_F } from 'src/constants/ids';

export default defineField({
  universalIdentifier: REV.MEMBER_ASSIGNED_TICKETS,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier,
  type: FieldType.RELATION,
  name: 'assignedTickets',
  label: 'Tickets asignados',
  icon: 'IconLifebuoy',
  relationTargetObjectMetadataUniversalIdentifier: OBJ.TICKET,
  relationTargetFieldMetadataUniversalIdentifier: TICKET_F.ASSIGNEE,
  universalSettings: { relationType: RelationType.ONE_TO_MANY },
});
