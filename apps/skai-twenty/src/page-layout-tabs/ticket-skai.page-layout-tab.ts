import {
  PageLayoutTabLayoutMode,
  PageLayoutWidgetVerticalListHeightBehavior,
  WidgetType,
  definePageLayoutTab,
  getSystemRecordPageLayoutUniversalIdentifier,
} from 'twenty-sdk/define';

import { APPLICATION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { FRONT, TAB, WIDGET, OBJ } from 'src/constants/ids';

// Pestaña «SKAI» (la última de la ficha): conversación con el cliente por WhatsApp, correo y llamada.
export default definePageLayoutTab({
  universalIdentifier: TAB.SKAI_TICKET,
  pageLayoutUniversalIdentifier: getSystemRecordPageLayoutUniversalIdentifier({
    objectMetadataApplicationUniversalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
    objectUniversalIdentifier: OBJ.TICKET,
  }),
  title: 'SKAI',
  position: 100,
  icon: 'IconMessageChatbot',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: WIDGET.SKAI_TICKET,
      title: 'SKAI',
      type: WidgetType.FRONT_COMPONENT,
      objectUniversalIdentifier: OBJ.TICKET,
      heightBehavior: PageLayoutWidgetVerticalListHeightBehavior.TAB_VIEWPORT,
      configuration: {
        configurationType: 'FRONT_COMPONENT',
        frontComponentUniversalIdentifier: FRONT.SKAI_THREAD,
      },
    },
  ],
});
