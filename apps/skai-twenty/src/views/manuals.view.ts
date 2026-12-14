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
  universalIdentifier: VIEW.MANUALS,
  name: 'Manuales y procedimientos',
  objectUniversalIdentifier: OBJ.KB_ARTICLE,
  icon: 'IconBook2',
  position: 2,
  type: ViewType.TABLE,
  fields: [
    {
      universalIdentifier: '884ba7ea-a385-4d8e-9576-16384a8bdd05',
      fieldMetadataUniversalIdentifier: systemField(OBJ.KB_ARTICLE, 'name'),
      position: 0,
      isVisible: true,
      size: 320,
    },
    {
      universalIdentifier: '0f598011-c7b9-4b7e-82f3-23ca909475db',
      fieldMetadataUniversalIdentifier: KB_F.ARTICLE_TYPE,
      position: 1,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: '5a086eaa-c6e7-4335-a696-8abd09aea72e',
      fieldMetadataUniversalIdentifier: KB_F.PRODUCT,
      position: 2,
      isVisible: true,
      size: 200,
    },
    {
      universalIdentifier: 'c2566b66-2b74-4316-a75f-a99a4d602e6a',
      fieldMetadataUniversalIdentifier: KB_F.STATUS,
      position: 3,
      isVisible: true,
      size: 130,
    },
    {
      universalIdentifier: 'c7babf77-69cb-453c-b502-0b654c32c026',
      fieldMetadataUniversalIdentifier: KB_F.SOURCE_URL,
      position: 4,
      isVisible: true,
      size: 220,
    },
  ],
  filters: [
    {
      universalIdentifier: '657d0176-4f00-4298-a307-1d382e596220',
      fieldMetadataUniversalIdentifier: KB_F.ARTICLE_TYPE,
      operand: ViewFilterOperand.IS,
      value: ["MANUAL", "PROCEDURE"],
    },
  ],
});
