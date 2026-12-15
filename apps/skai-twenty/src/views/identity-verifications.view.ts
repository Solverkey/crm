import {
  defineView,
  getFieldUniversalIdentifier,
  ViewSortDirection,
  ViewType,
} from 'twenty-sdk/define';

import { OBJ, VERIF_F, VIEW } from 'src/constants/ids';
import { APPLICATION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';

const systemField = (objectUniversalIdentifier: string, name: string) =>
  getFieldUniversalIdentifier({
    applicationUniversalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
    objectUniversalIdentifier,
    name,
  });

export default defineView({
  universalIdentifier: VIEW.IDENTITY_VERIFICATIONS,
  name: 'Últimas verificaciones',
  objectUniversalIdentifier: OBJ.IDENTITY_VERIFICATION,
  icon: 'IconShieldCheck',
  position: 0,
  type: ViewType.TABLE,
  fields: [
    {
      universalIdentifier: '19735fd5-375d-4c4b-b14a-4887b054d009',
      fieldMetadataUniversalIdentifier: systemField(OBJ.IDENTITY_VERIFICATION, 'name'),
      position: 0,
      isVisible: true,
      size: 220,
    },
    {
      universalIdentifier: '4cf76439-edac-4e7e-b799-ad008fb2359a',
      fieldMetadataUniversalIdentifier: VERIF_F.STATUS,
      position: 1,
      isVisible: true,
      size: 130,
    },
    {
      universalIdentifier: 'eeb32697-89ad-4ba6-ba19-c0bb7ec6ae4d',
      fieldMetadataUniversalIdentifier: VERIF_F.METHOD,
      position: 2,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: 'd0a334d0-4771-4ef0-9cf6-7e95faa1956b',
      fieldMetadataUniversalIdentifier: VERIF_F.PERSON,
      position: 3,
      isVisible: true,
      size: 170,
    },
    {
      universalIdentifier: '4986601a-0720-4940-af5c-7f975098c526',
      fieldMetadataUniversalIdentifier: VERIF_F.CHANNEL,
      position: 4,
      isVisible: true,
      size: 110,
    },
    {
      universalIdentifier: 'c7e1f89f-29fe-4560-ae81-373f750c45b1',
      fieldMetadataUniversalIdentifier: VERIF_F.DETAIL,
      position: 5,
      isVisible: true,
      size: 300,
    },
    {
      universalIdentifier: '509700ca-0fa3-497f-8bb8-31629db7c62b',
      fieldMetadataUniversalIdentifier: systemField(OBJ.IDENTITY_VERIFICATION, 'createdAt'),
      position: 6,
      isVisible: true,
      size: 150,
    },
  ],
  sorts: [
    {
      universalIdentifier: '8141d753-1847-4dfa-b9e3-e84b9ce274c0',
      fieldMetadataUniversalIdentifier: systemField(OBJ.IDENTITY_VERIFICATION, 'createdAt'),
      direction: ViewSortDirection.DESC,
    },
  ],
});
