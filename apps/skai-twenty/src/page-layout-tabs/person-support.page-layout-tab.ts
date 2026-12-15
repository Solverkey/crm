import {
  definePageLayoutTab,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

import { REV, TAB, VIEW, WIDGET } from 'src/constants/ids';
import {
  PERSON_OBJECT_UNIVERSAL_IDENTIFIER,
  PERSON_RECORD_PAGE_UNIVERSAL_IDENTIFIER,
} from 'src/constants/workspace-objects';

// Pestaña "Soporte": tickets que ha abierto el contacto, comunicaciones SKAI y verificaciones de identidad.
export default definePageLayoutTab({
  universalIdentifier: TAB.PERSON_SUPPORT,
  pageLayoutUniversalIdentifier: PERSON_RECORD_PAGE_UNIVERSAL_IDENTIFIER,
  title: 'Soporte',
  position: 14,
  icon: 'IconHeadset',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: WIDGET.PERSON_TICKETS,
      title: 'Tickets',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: PERSON_OBJECT_UNIVERSAL_IDENTIFIER,
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: REV.PERSON_TICKETS,
        fieldDisplayMode: 'TABLE',
        viewId: VIEW.RT_PERSON_TICKETS,
        isUIEditable: true,
      },
    },
    {
      universalIdentifier: WIDGET.PERSON_MESSAGES,
      title: 'Comunicaciones SKAI',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: PERSON_OBJECT_UNIVERSAL_IDENTIFIER,
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: REV.PERSON_SKAI_MESSAGES,
        fieldDisplayMode: 'TABLE',
        viewId: VIEW.RT_PERSON_MESSAGES,
        isUIEditable: true,
      },
    },
    {
      universalIdentifier: WIDGET.PERSON_VERIFICATIONS,
      title: 'Verificaciones de identidad',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: PERSON_OBJECT_UNIVERSAL_IDENTIFIER,
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: REV.PERSON_IDENTITY_VERIFICATIONS,
        fieldDisplayMode: 'TABLE',
        viewId: VIEW.RT_PERSON_VERIFICATIONS,
        isUIEditable: false,
      },
    },
  ],
});
