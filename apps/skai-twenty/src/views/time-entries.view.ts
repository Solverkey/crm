import {
  AggregateOperations,
  defineView,
  getFieldUniversalIdentifier,
  ViewSortDirection,
  ViewType,
} from 'twenty-sdk/define';

import { OBJ, TIME_F, VIEW } from 'src/constants/ids';
import { APPLICATION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';

const nameField = getFieldUniversalIdentifier({
  applicationUniversalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier: OBJ.TIME_ENTRY,
  name: 'name',
});

// Todas las imputaciones, la más reciente arriba, con la suma de horas al pie.
// Con los filtros de Twenty (Inicio, Técnico, Empresa, Ticket) da cualquier corte.
export default defineView({
  universalIdentifier: VIEW.TIME_ENTRIES,
  name: 'Imputaciones de horas',
  objectUniversalIdentifier: OBJ.TIME_ENTRY,
  icon: 'IconClockPlay',
  position: 0,
  type: ViewType.TABLE,
  fields: [
    { universalIdentifier: '1023b38c-f73b-4588-aec4-88097fdb25df', fieldMetadataUniversalIdentifier: nameField, position: 0, isVisible: true, size: 240 },
    { universalIdentifier: 'c7e1ee34-0eee-4bac-b31f-f31a0ab2d2b1', fieldMetadataUniversalIdentifier: TIME_F.STARTED_AT, position: 1, isVisible: true, size: 150 },
    {
      universalIdentifier: 'a55a429f-c826-4f30-b39f-7c7b09ef3c1a',
      fieldMetadataUniversalIdentifier: TIME_F.HOURS,
      position: 2,
      isVisible: true,
      size: 100,
      aggregateOperation: AggregateOperations.SUM,
    },
    { universalIdentifier: '5c372e74-ddf7-4545-8047-879aa4727dec', fieldMetadataUniversalIdentifier: TIME_F.TECHNICIAN, position: 3, isVisible: true, size: 160 },
    { universalIdentifier: '2f6096be-6065-4b4b-9c84-a9b8de051821', fieldMetadataUniversalIdentifier: TIME_F.COMPANY, position: 4, isVisible: true, size: 180 },
    { universalIdentifier: 'e26d665c-5e37-4538-bb11-939ec184bec3', fieldMetadataUniversalIdentifier: TIME_F.TICKET, position: 5, isVisible: true, size: 180 },
    { universalIdentifier: 'f353f023-3731-4de6-8f3d-c82937957bc2', fieldMetadataUniversalIdentifier: TIME_F.TASK, position: 6, isVisible: true, size: 180 },
    { universalIdentifier: '8af24b48-75b3-4de7-9f8a-ab4e490f16af', fieldMetadataUniversalIdentifier: TIME_F.SOURCE, position: 7, isVisible: true, size: 110 },
    { universalIdentifier: 'a9cbe72c-d422-43d8-b462-b8ddd7778cb5', fieldMetadataUniversalIdentifier: TIME_F.IS_RUNNING, position: 8, isVisible: true, size: 100 },
    { universalIdentifier: 'a2fb12c0-e3e9-4d2b-9fd6-9872ab4dcb14', fieldMetadataUniversalIdentifier: TIME_F.MINUTES, position: 9, isVisible: false, size: 100 },
    { universalIdentifier: '8bee2681-1657-4b8c-9bac-06243216469c', fieldMetadataUniversalIdentifier: TIME_F.ENDED_AT, position: 10, isVisible: false, size: 150 },
  ],
  sorts: [
    {
      universalIdentifier: '902247dd-06c5-4f50-9ca6-feb6018ad00a',
      fieldMetadataUniversalIdentifier: TIME_F.STARTED_AT,
      direction: ViewSortDirection.DESC,
    },
  ],
});
