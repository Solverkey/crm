import {
  definePageLayoutTab,
  getSystemRecordPageLayoutUniversalIdentifier,
  PageLayoutTabLayoutMode,
  PageLayoutWidgetVerticalListHeightBehavior,
  WidgetType,
} from 'twenty-sdk/define';

import { APPLICATION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { FRONT, OBJ, TAB, WIDGET } from 'src/constants/ids';

// Pestaña «Descripción y solución»: editor grande, a toda la altura, de los textos largos de la ficha.
export default definePageLayoutTab({
  universalIdentifier: TAB.TICKET_TEXT_EDITOR,
  pageLayoutUniversalIdentifier: getSystemRecordPageLayoutUniversalIdentifier({
  objectMetadataApplicationUniversalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier: OBJ.TICKET,
}),
  title: 'Descripción y solución',
  position: 15,
  icon: 'IconAlignLeft',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: WIDGET.TICKET_TEXT_EDITOR,
      title: 'Descripción y solución',
      type: WidgetType.FRONT_COMPONENT,
      objectUniversalIdentifier: OBJ.TICKET,
      heightBehavior: PageLayoutWidgetVerticalListHeightBehavior.TAB_VIEWPORT,
      configuration: {
        configurationType: 'FRONT_COMPONENT',
        frontComponentUniversalIdentifier: FRONT.TICKET_TEXT_EDITOR,
      },
    },
  ],
});
