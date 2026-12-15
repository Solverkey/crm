import {
  definePageLayoutTab,
  getSystemRecordPageLayoutUniversalIdentifier,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

import { APPLICATION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { KB_F, OBJ, TAB, VIEW, WIDGET } from 'src/constants/ids';

// Pestaña «Tickets»: tickets que se resolvieron con este artículo.
export default definePageLayoutTab({
  universalIdentifier: TAB.KB_TICKETS,
  pageLayoutUniversalIdentifier: getSystemRecordPageLayoutUniversalIdentifier({
    objectMetadataApplicationUniversalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
    objectUniversalIdentifier: OBJ.KB_ARTICLE,
  }),
  title: 'Tickets',
  position: 16,
  icon: 'IconTicket',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: WIDGET.KB_TICKETS,
      title: 'Tickets resueltos con este artículo',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: OBJ.KB_ARTICLE,
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: KB_F.TICKETS,
        fieldDisplayMode: 'TABLE',
        viewId: VIEW.RT_KB_TICKETS,
        isUIEditable: true,
      },
    },
  ],
});
