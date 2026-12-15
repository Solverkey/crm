import {
  CommandMenuItemAvailabilityType,
  defineCommandMenuItem,
  numberOfSelectedRecords,
} from 'twenty-sdk/define';

import { CMD, FRONT } from 'src/constants/ids';
import { QUOTE_OBJECT_UNIVERSAL_IDENTIFIER } from 'src/constants/workspace-objects';

// Botón «Propuesta PDF» fijado en la ficha del presupuesto.
export default defineCommandMenuItem({
  universalIdentifier: CMD.QUOTE_PROPOSAL,
  label: 'Propuesta para el cliente (PDF)',
  shortLabel: 'Propuesta PDF',
  isPinned: true,
  availabilityType: CommandMenuItemAvailabilityType.RECORD_SELECTION,
  availabilityObjectUniversalIdentifier: QUOTE_OBJECT_UNIVERSAL_IDENTIFIER,
  conditionalAvailabilityExpression: numberOfSelectedRecords === 1,
  frontComponentUniversalIdentifier: FRONT.QUOTE_PROPOSAL,
});
