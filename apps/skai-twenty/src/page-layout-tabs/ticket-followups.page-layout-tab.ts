import {
  definePageLayoutTab,
  getSystemRecordPageLayoutUniversalIdentifier,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

import { APPLICATION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { OBJ, TAB, TICKET_F, VIEW, WIDGET } from 'src/constants/ids';

// Pestaña «Comentarios y seguimiento»: seguimientos y comunicaciones SKAI del ticket, a todo el ancho.
export default definePageLayoutTab({
  universalIdentifier: TAB.TICKET_FOLLOWUPS,
  pageLayoutUniversalIdentifier: getSystemRecordPageLayoutUniversalIdentifier({
    objectMetadataApplicationUniversalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
    objectUniversalIdentifier: OBJ.TICKET,
  }),
  title: 'Comentarios y seguimiento',
  position: 16,
  icon: 'IconMessages',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: WIDGET.TICKET_FOLLOWUPS,
      title: 'Seguimientos',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: OBJ.TICKET,
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: TICKET_F.FOLLOWUPS,
        fieldDisplayMode: 'TABLE',
        viewId: VIEW.RT_TICKET_FOLLOWUPS,
        isUIEditable: true,
      },
    },
    {
      universalIdentifier: WIDGET.TICKET_MESSAGES,
      title: 'Comunicaciones SKAI',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: OBJ.TICKET,
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: TICKET_F.SKAI_MESSAGES,
        fieldDisplayMode: 'TABLE',
        viewId: VIEW.RT_TICKET_MESSAGES,
        isUIEditable: true,
      },
    },
  ],
});
