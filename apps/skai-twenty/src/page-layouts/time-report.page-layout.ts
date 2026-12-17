import {
  definePageLayout,
  PageLayoutTabLayoutMode,
  PageLayoutType,
  PageLayoutWidgetVerticalListHeightBehavior,
  WidgetType,
} from 'twenty-sdk/define';

import { FRONT, PAGE, WIDGET } from 'src/constants/ids';

// Página suelta «Informe de horas» del menú Soporte.
export default definePageLayout({
  universalIdentifier: PAGE.TIME_REPORT,
  name: 'Informe de horas',
  type: PageLayoutType.STANDALONE_PAGE,
  tabs: [
    {
      universalIdentifier: PAGE.TIME_REPORT_TAB,
      title: 'Informe de horas',
      position: 0,
      icon: 'IconChartBar',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: WIDGET.TIME_REPORT,
          title: 'Informe de horas',
          type: WidgetType.FRONT_COMPONENT,
          heightBehavior: PageLayoutWidgetVerticalListHeightBehavior.TAB_VIEWPORT,
          configuration: {
            configurationType: 'FRONT_COMPONENT',
            frontComponentUniversalIdentifier: FRONT.TIME_REPORT,
          },
        },
      ],
    },
  ],
});
