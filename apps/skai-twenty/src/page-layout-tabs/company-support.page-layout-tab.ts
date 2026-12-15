import {
  definePageLayoutTab,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

import { REV, TAB, VIEW, WIDGET } from 'src/constants/ids';
import {
  COMPANY_OBJECT_UNIVERSAL_IDENTIFIER,
  COMPANY_RECORD_PAGE_UNIVERSAL_IDENTIFIER,
} from 'src/constants/workspace-objects';

// Pestaña "Soporte": tickets, comunicaciones SKAI y documentación propia de la cuenta.
export default definePageLayoutTab({
  universalIdentifier: TAB.COMPANY_SUPPORT,
  pageLayoutUniversalIdentifier: COMPANY_RECORD_PAGE_UNIVERSAL_IDENTIFIER,
  title: 'Soporte',
  position: 14,
  icon: 'IconHeadset',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: WIDGET.COMPANY_TICKETS,
      title: 'Tickets',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: COMPANY_OBJECT_UNIVERSAL_IDENTIFIER,
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: REV.COMPANY_TICKETS,
        fieldDisplayMode: 'TABLE',
        viewId: VIEW.RT_COMPANY_TICKETS,
        isUIEditable: true,
      },
    },
    {
      universalIdentifier: WIDGET.COMPANY_MESSAGES,
      title: 'Comunicaciones SKAI',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: COMPANY_OBJECT_UNIVERSAL_IDENTIFIER,
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: REV.COMPANY_SKAI_MESSAGES,
        fieldDisplayMode: 'TABLE',
        viewId: VIEW.RT_COMPANY_MESSAGES,
        isUIEditable: true,
      },
    },
    {
      universalIdentifier: WIDGET.COMPANY_KB,
      title: 'Documentación de la cuenta',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: COMPANY_OBJECT_UNIVERSAL_IDENTIFIER,
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: REV.COMPANY_KB_ARTICLES,
        fieldDisplayMode: 'TABLE',
        viewId: VIEW.RT_COMPANY_KB,
        isUIEditable: true,
      },
    },
  ],
});
