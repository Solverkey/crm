import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { OBJ, REV, TICKET_F } from 'src/constants/ids';

export default defineField({
  universalIdentifier: REV.COMPANY_TICKETS,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  type: FieldType.RELATION,
  name: 'tickets',
  label: 'Tickets',
  icon: 'IconLifebuoy',
  relationTargetObjectMetadataUniversalIdentifier: OBJ.TICKET,
  relationTargetFieldMetadataUniversalIdentifier: TICKET_F.COMPANY,
  universalSettings: { relationType: RelationType.ONE_TO_MANY },
});
