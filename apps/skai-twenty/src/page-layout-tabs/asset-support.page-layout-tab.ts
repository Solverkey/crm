import {
  definePageLayoutTab,
  PageLayoutTabLayoutMode,
  WidgetType,
} from 'twenty-sdk/define';

import { REV, TAB, VIEW, WIDGET } from 'src/constants/ids';
import {
  ASSET_OBJECT_UNIVERSAL_IDENTIFIER,
  ASSET_RECORD_PAGE_UNIVERSAL_IDENTIFIER,
} from 'src/constants/workspace-objects';

// Pestaña "Soporte": tickets del activo y sus manuales.
export default definePageLayoutTab({
  universalIdentifier: TAB.ASSET_SUPPORT,
  pageLayoutUniversalIdentifier: ASSET_RECORD_PAGE_UNIVERSAL_IDENTIFIER,
  title: 'Soporte',
  position: 14,
  icon: 'IconHeadset',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: WIDGET.ASSET_TICKETS,
      title: 'Tickets',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: ASSET_OBJECT_UNIVERSAL_IDENTIFIER,
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: REV.ASSET_TICKETS,
        fieldDisplayMode: 'TABLE',
        viewId: VIEW.RT_ASSET_TICKETS,
        isUIEditable: true,
      },
    },
    {
      universalIdentifier: WIDGET.ASSET_KB,
      title: 'Documentación',
      type: WidgetType.FIELD,
      objectUniversalIdentifier: ASSET_OBJECT_UNIVERSAL_IDENTIFIER,
      configuration: {
        configurationType: 'FIELD',
        fieldMetadataId: REV.ASSET_KB_ARTICLES,
        fieldDisplayMode: 'TABLE',
        viewId: VIEW.RT_ASSET_KB,
        isUIEditable: true,
      },
    },
  ],
});
