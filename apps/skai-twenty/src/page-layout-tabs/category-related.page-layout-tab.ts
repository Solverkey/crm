import {
  definePageLayoutTab,
  getSystemRecordPageLayoutUniversalIdentifier,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

import { APPLICATION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { CATEGORY_F, OBJ, TAB, VIEW, WIDGET } from 'src/constants/ids';

// Pestaña «Técnicos y tickets» de la categoría de soporte.
export default definePageLayoutTab({
  universalIdentifier: TAB.CATEGORY_RELATED,
  pageLayoutUniversalIdentifier: getSystemRecordPageLayoutUniversalIdentifier({
    objectMetadataApplicationUniversalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
    objectUniversalIdentifier: OBJ.CATEGORY,
  }),
  title: 'Técnicos y tickets',
  position: 11,
  icon: 'IconUsers',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: WIDGET.CATEGORY_TECHNICIANS,
      title: 'Técnicos',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: OBJ.CATEGORY,
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: CATEGORY_F.TECHNICIANS,
        fieldDisplayMode: 'TABLE',
        viewId: VIEW.RT_CATEGORY_TECHNICIANS,
        isUIEditable: true,
      },
    },
    {
      universalIdentifier: WIDGET.CATEGORY_TICKETS,
      title: 'Tickets',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: OBJ.CATEGORY,
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: CATEGORY_F.TICKETS,
        fieldDisplayMode: 'TABLE',
        viewId: VIEW.RT_CATEGORY_TICKETS,
        isUIEditable: true,
      },
    },
    {
      universalIdentifier: WIDGET.CATEGORY_KB,
      title: 'Artículos',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: OBJ.CATEGORY,
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: CATEGORY_F.KB_ARTICLES,
        fieldDisplayMode: 'TABLE',
        viewId: VIEW.RT_CATEGORY_KB,
        isUIEditable: true,
      },
    },
  ],
});
