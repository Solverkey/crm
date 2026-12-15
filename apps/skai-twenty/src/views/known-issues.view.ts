import {
  defineView,
  getFieldUniversalIdentifier,
  ViewFilterOperand,
  ViewSortDirection,
  ViewType,
} from 'twenty-sdk/define';

import { KB_F, OBJ, VIEW } from 'src/constants/ids';
import { APPLICATION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';

const systemField = (objectUniversalIdentifier: string, name: string) =>
  getFieldUniversalIdentifier({
    applicationUniversalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
    objectUniversalIdentifier,
    name,
  });

export default defineView({
  universalIdentifier: VIEW.KNOWN_ISSUES,
  name: 'Avisos de servicio activos',
  objectUniversalIdentifier: OBJ.KB_ARTICLE,
  icon: 'IconAlertTriangle',
  position: 3,
  type: ViewType.TABLE,
  fields: [
    {
      universalIdentifier: 'af3bd897-dc0e-44f9-8bff-4bee7581713e',
      fieldMetadataUniversalIdentifier: systemField(OBJ.KB_ARTICLE, 'name'),
      position: 0,
      isVisible: true,
      size: 320,
    },
    {
      universalIdentifier: '4759320c-8d20-42e6-b92a-3221ef74edbb',
      fieldMetadataUniversalIdentifier: KB_F.PRODUCT,
      position: 1,
      isVisible: true,
      size: 200,
    },
    {
      universalIdentifier: '5a894b6d-be3f-4c25-ac51-9d37776b389e',
      fieldMetadataUniversalIdentifier: KB_F.COMPANY,
      position: 2,
      isVisible: true,
      size: 200,
    },
    {
      universalIdentifier: 'aefea8d7-45f5-4268-a3fd-caf7de413f0c',
      fieldMetadataUniversalIdentifier: KB_F.CONTENT,
      position: 3,
      isVisible: true,
      size: 360,
    },
  ],
  filters: [
    {
      universalIdentifier: '8d760606-b3b6-4bfc-b146-1f29af037fb3',
      fieldMetadataUniversalIdentifier: KB_F.ARTICLE_TYPE,
      operand: ViewFilterOperand.IS,
      value: ["KNOWN_ISSUE"],
    },
    {
      universalIdentifier: 'e32e1966-45b7-4bbb-aee9-d96ddab9ecdc',
      fieldMetadataUniversalIdentifier: KB_F.STATUS,
      operand: ViewFilterOperand.IS,
      value: ["PUBLISHED"],
    },
  ],
});
