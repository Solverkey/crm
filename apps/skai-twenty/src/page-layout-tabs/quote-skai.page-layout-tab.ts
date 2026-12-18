import {
  PageLayoutTabLayoutMode,
  PageLayoutWidgetVerticalListHeightBehavior,
  WidgetType,
  definePageLayoutTab,
} from 'twenty-sdk/define';

import { FRONT, TAB, WIDGET } from 'src/constants/ids';
import {
  QUOTE_OBJECT_UNIVERSAL_IDENTIFIER,
  QUOTE_RECORD_PAGE_UNIVERSAL_IDENTIFIER,
} from 'src/constants/workspace-objects';

// Pestaña «SKAI» (la última de la ficha): conversación con el cliente por WhatsApp, correo y llamada.
export default definePageLayoutTab({
  universalIdentifier: TAB.SKAI_QUOTE,
  pageLayoutUniversalIdentifier: QUOTE_RECORD_PAGE_UNIVERSAL_IDENTIFIER,
  title: 'SKAI',
  position: 100,
  icon: 'IconMessageChatbot',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: WIDGET.SKAI_QUOTE,
      title: 'SKAI',
      type: WidgetType.FRONT_COMPONENT,
      objectUniversalIdentifier: QUOTE_OBJECT_UNIVERSAL_IDENTIFIER,
      heightBehavior: PageLayoutWidgetVerticalListHeightBehavior.TAB_VIEWPORT,
      configuration: {
        configurationType: 'FRONT_COMPONENT',
        frontComponentUniversalIdentifier: FRONT.SKAI_THREAD,
      },
    },
  ],
});
