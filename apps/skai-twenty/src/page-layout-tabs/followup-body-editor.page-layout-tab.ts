import {
  definePageLayoutTab,
  getSystemRecordPageLayoutUniversalIdentifier,
  PageLayoutTabLayoutMode,
  PageLayoutWidgetVerticalListHeightBehavior,
  WidgetType,
} from 'twenty-sdk/define';

import { APPLICATION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { FRONT, OBJ, TAB, WIDGET } from 'src/constants/ids';

// Pestaña «Contenido»: editor grande, a toda la altura, de los textos largos de la ficha.
export default definePageLayoutTab({
  universalIdentifier: TAB.FOLLOWUP_BODY_EDITOR,
  pageLayoutUniversalIdentifier: getSystemRecordPageLayoutUniversalIdentifier({
  objectMetadataApplicationUniversalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier: OBJ.FOLLOWUP,
}),
  title: 'Contenido',
  position: 15,
  icon: 'IconAlignLeft',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: WIDGET.FOLLOWUP_BODY_EDITOR,
      title: 'Contenido',
      type: WidgetType.FRONT_COMPONENT,
      objectUniversalIdentifier: OBJ.FOLLOWUP,
      heightBehavior: PageLayoutWidgetVerticalListHeightBehavior.TAB_VIEWPORT,
      configuration: {
        configurationType: 'FRONT_COMPONENT',
        frontComponentUniversalIdentifier: FRONT.FOLLOWUP_BODY_EDITOR,
      },
    },
  ],
});
