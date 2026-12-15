import {
  defineField,
  FieldType,
  RelationType,
} from 'twenty-sdk/define';

import { OBJ, REV, TICKET_F } from 'src/constants/ids';
import { ASSET_OBJECT_UNIVERSAL_IDENTIFIER } from 'src/constants/workspace-objects';

export default defineField({
  universalIdentifier: REV.ASSET_TICKETS,
  objectUniversalIdentifier: ASSET_OBJECT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'tickets',
  label: 'Tickets',
  icon: 'IconLifebuoy',
  relationTargetObjectMetadataUniversalIdentifier: OBJ.TICKET,
  relationTargetFieldMetadataUniversalIdentifier: TICKET_F.ASSET,
  universalSettings: { relationType: RelationType.ONE_TO_MANY },
});
