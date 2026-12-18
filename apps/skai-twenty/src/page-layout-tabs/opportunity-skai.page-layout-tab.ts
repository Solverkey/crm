import {
  PageLayoutTabLayoutMode,
  PageLayoutWidgetVerticalListHeightBehavior,
  STANDARD_OBJECT,
  STANDARD_PAGE_LAYOUT,
  WidgetType,
  definePageLayoutTab,
} from 'twenty-sdk/define';

import { FRONT, TAB, WIDGET } from 'src/constants/ids';

// Pestaña «SKAI» (la última de la ficha): conversación con el cliente por WhatsApp, correo y llamada.
export default definePageLayoutTab({
  universalIdentifier: TAB.SKAI_OPPORTUNITY,
  pageLayoutUniversalIdentifier: STANDARD_PAGE_LAYOUT.opportunityRecordPage.universalIdentifier,
  title: 'SKAI',
  position: 100,
  icon: 'IconMessageChatbot',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: WIDGET.SKAI_OPPORTUNITY,
      title: 'SKAI',
      type: WidgetType.FRONT_COMPONENT,
      objectUniversalIdentifier: STANDARD_OBJECT.opportunity.universalIdentifier,
      heightBehavior: PageLayoutWidgetVerticalListHeightBehavior.TAB_VIEWPORT,
      configuration: {
        configurationType: 'FRONT_COMPONENT',
        frontComponentUniversalIdentifier: FRONT.SKAI_THREAD,
      },
    },
  ],
});
