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
  universalIdentifier: TAB.SKAI_TASK,
  pageLayoutUniversalIdentifier: STANDARD_PAGE_LAYOUT.taskRecordPage.universalIdentifier,
  title: 'SKAI',
  position: 100,
  icon: 'IconMessageChatbot',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: WIDGET.SKAI_TASK,
      title: 'SKAI',
      type: WidgetType.FRONT_COMPONENT,
      objectUniversalIdentifier: STANDARD_OBJECT.task.universalIdentifier,
      heightBehavior: PageLayoutWidgetVerticalListHeightBehavior.TAB_VIEWPORT,
      configuration: {
        configurationType: 'FRONT_COMPONENT',
        frontComponentUniversalIdentifier: FRONT.SKAI_THREAD,
      },
    },
  ],
});
