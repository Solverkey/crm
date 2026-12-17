import {
  definePageLayoutTab,
  STANDARD_OBJECT,
  STANDARD_PAGE_LAYOUT,
  PageLayoutTabLayoutMode,
  PageLayoutWidgetVerticalListHeightBehavior,
  WidgetType,
} from 'twenty-sdk/define';

import { FRONT, TAB, WIDGET } from 'src/constants/ids';

// Pestaña «Tiempo» de la tarea: cronómetro e imputación de horas.
export default definePageLayoutTab({
  universalIdentifier: TAB.TASK_TIME,
  pageLayoutUniversalIdentifier: STANDARD_PAGE_LAYOUT.taskRecordPage.universalIdentifier,
  title: 'Tiempo',
  position: 15,
  icon: 'IconClockPlay',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: WIDGET.TASK_TIME,
      title: 'Tiempo',
      type: WidgetType.FRONT_COMPONENT,
      objectUniversalIdentifier: STANDARD_OBJECT.task.universalIdentifier,
      heightBehavior: PageLayoutWidgetVerticalListHeightBehavior.TAB_VIEWPORT,
      configuration: {
        configurationType: 'FRONT_COMPONENT',
        frontComponentUniversalIdentifier: FRONT.TASK_TIME,
      },
    },
  ],
});
