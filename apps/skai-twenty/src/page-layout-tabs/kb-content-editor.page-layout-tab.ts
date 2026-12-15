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
  universalIdentifier: TAB.KB_CONTENT_EDITOR,
  pageLayoutUniversalIdentifier: getSystemRecordPageLayoutUniversalIdentifier({
  objectMetadataApplicationUniversalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier: OBJ.KB_ARTICLE,
}),
  title: 'Contenido',
  position: 15,
  icon: 'IconAlignLeft',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: WIDGET.KB_CONTENT_EDITOR,
      title: 'Contenido',
      type: WidgetType.FRONT_COMPONENT,
      objectUniversalIdentifier: OBJ.KB_ARTICLE,
      heightBehavior: PageLayoutWidgetVerticalListHeightBehavior.TAB_VIEWPORT,
      configuration: {
        configurationType: 'FRONT_COMPONENT',
        frontComponentUniversalIdentifier: FRONT.KB_CONTENT_EDITOR,
      },
    },
  ],
});
