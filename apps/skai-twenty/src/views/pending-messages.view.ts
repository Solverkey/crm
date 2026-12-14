import {
  defineView,
  getFieldUniversalIdentifier,
  ViewFilterOperand,
  ViewSortDirection,
  ViewType,
} from 'twenty-sdk/define';

import { MSG_F, OBJ, VIEW } from 'src/constants/ids';
import { APPLICATION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';

const systemField = (objectUniversalIdentifier: string, name: string) =>
  getFieldUniversalIdentifier({
    applicationUniversalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
    objectUniversalIdentifier,
    name,
  });

export default defineView({
  universalIdentifier: VIEW.PENDING_MESSAGES,
  name: 'Envíos con error o pendientes',
  objectUniversalIdentifier: OBJ.SKAI_MESSAGE,
  icon: 'IconAlertTriangle',
  position: 1,
  type: ViewType.TABLE,
  fields: [
    {
      universalIdentifier: 'a191bac9-d3ef-41bb-9ebd-a9aa4403038d',
      fieldMetadataUniversalIdentifier: systemField(OBJ.SKAI_MESSAGE, 'name'),
      position: 0,
      isVisible: true,
      size: 240,
    },
    {
      universalIdentifier: '264584ae-5af2-400c-9b6d-52e096d169a2',
      fieldMetadataUniversalIdentifier: MSG_F.STATUS,
      position: 1,
      isVisible: true,
      size: 130,
    },
    {
      universalIdentifier: '2423c462-6f69-4178-bcff-e34efe30a535',
      fieldMetadataUniversalIdentifier: MSG_F.CHANNEL,
      position: 2,
      isVisible: true,
      size: 110,
    },
    {
      universalIdentifier: '2582020c-6934-46d5-bafd-5d6f2e2d4418',
      fieldMetadataUniversalIdentifier: MSG_F.PERSON,
      position: 3,
      isVisible: true,
      size: 170,
    },
    {
      universalIdentifier: '8727b63a-a0dd-4db8-b7e1-94c342a4c1d8',
      fieldMetadataUniversalIdentifier: MSG_F.DESTINATION,
      position: 4,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: '503a5444-4a12-470a-a218-a5fe101a59ec',
      fieldMetadataUniversalIdentifier: MSG_F.ERROR_MESSAGE,
      position: 5,
      isVisible: true,
      size: 320,
    },
    {
      universalIdentifier: 'b2e62da9-ab29-400c-b8da-5279a90ff913',
      fieldMetadataUniversalIdentifier: MSG_F.TICKET,
      position: 6,
      isVisible: true,
      size: 140,
    },
    {
      universalIdentifier: 'f368aa13-a02e-405e-9433-4edd58b063bf',
      fieldMetadataUniversalIdentifier: systemField(OBJ.SKAI_MESSAGE, 'createdAt'),
      position: 7,
      isVisible: true,
      size: 150,
    },
  ],
  filters: [
    {
      universalIdentifier: '4142bfae-aab1-47ea-883e-31e20c4238d0',
      fieldMetadataUniversalIdentifier: MSG_F.STATUS,
      operand: ViewFilterOperand.IS,
      value: ["DRAFT", "SEND", "FAILED"],
    },
  ],
});
