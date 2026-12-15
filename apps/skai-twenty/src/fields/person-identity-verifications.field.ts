import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { OBJ, REV, VERIF_F } from 'src/constants/ids';

export default defineField({
  universalIdentifier: REV.PERSON_IDENTITY_VERIFICATIONS,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.person.universalIdentifier,
  type: FieldType.RELATION,
  name: 'identityVerifications',
  label: 'Verificaciones de identidad',
  icon: 'IconShieldCheck',
  relationTargetObjectMetadataUniversalIdentifier: OBJ.IDENTITY_VERIFICATION,
  relationTargetFieldMetadataUniversalIdentifier: VERIF_F.PERSON,
  universalSettings: { relationType: RelationType.ONE_TO_MANY },
});
