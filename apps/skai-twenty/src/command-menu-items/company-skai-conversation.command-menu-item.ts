import {
  CommandMenuItemAvailabilityType,
  defineCommandMenuItem,
  numberOfSelectedRecords,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { CMD, FRONT } from 'src/constants/ids';

// Botón «SKAI» en la ficha (como «Escribir correo»): abre el panel para iniciar
// una conversación por WhatsApp, llamada o correo.
export default defineCommandMenuItem({
  universalIdentifier: CMD.COMPANY_SKAI_CONVERSATION,
  label: 'Iniciar conversación con SKAI',
  shortLabel: 'SKAI',
  isPinned: true,
  availabilityType: CommandMenuItemAvailabilityType.RECORD_SELECTION,
  availabilityObjectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  conditionalAvailabilityExpression: numberOfSelectedRecords === 1,
  frontComponentUniversalIdentifier: FRONT.SKAI_CONVERSATION,
});
