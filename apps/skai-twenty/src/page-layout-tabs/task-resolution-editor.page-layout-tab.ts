import {
  definePageLayoutTab,
  STANDARD_OBJECT,
  STANDARD_PAGE_LAYOUT,
  PageLayoutTabLayoutMode,
  PageLayoutWidgetVerticalListHeightBehavior,
  WidgetType,
} from 'twenty-sdk/define';

import { FRONT, TAB, WIDGET } from 'src/constants/ids';

// Pestaña «Solución»: editor grande, a toda la altura, de los textos largos de la ficha.
export default definePageLayoutTab({
  universalIdentifier: TAB.TASK_RESOLUTION_EDITOR,
  pageLayoutUniversalIdentifier: STANDARD_PAGE_LAYOUT.taskRecordPage.universalIdentifier,
  title: 'Solución',
  position: 16,
  icon: 'IconCircleCheck',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: WIDGET.TASK_RESOLUTION_EDITOR,
      title: 'Solución',
      type: WidgetType.FRONT_COMPONENT,
      objectUniversalIdentifier: STANDARD_OBJECT.task.universalIdentifier,
      heightBehavior: PageLayoutWidgetVerticalListHeightBehavior.TAB_VIEWPORT,
      configuration: {
        configurationType: 'FRONT_COMPONENT',
        frontComponentUniversalIdentifier: FRONT.TASK_RESOLUTION_EDITOR,
      },
    },
  ],
});
