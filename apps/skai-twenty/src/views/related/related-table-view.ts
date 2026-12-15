import {
  getFieldUniversalIdentifier,
  ViewFilterOperand,
  ViewOpenRecordIn,
  ViewType,
} from 'twenty-sdk/define';

import { APPLICATION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';

// Vista de una tabla de registros relacionados dentro de una ficha
// (p. ej. «Tickets» en la pestaña Soporte de la cuenta). Sin una vista
// propia, Twenty no pinta la tabla; el filtro «es el registro actual»
// limita las filas a las de la ficha abierta.

export const systemField = (objectUniversalIdentifier: string, name: string) =>
  getFieldUniversalIdentifier({
    applicationUniversalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
    objectUniversalIdentifier,
    name,
  });

export type RelatedColumn = { id: string; field: string; size: number };

export const relatedTableViewConfig = ({
  id,
  name,
  objectUniversalIdentifier,
  icon,
  filter,
  columns,
}: {
  id: string;
  name: string;
  objectUniversalIdentifier: string;
  icon: string;
  filter: { id: string; field: string };
  columns: RelatedColumn[];
}) => ({
    universalIdentifier: id,
    name,
    objectUniversalIdentifier,
    type: ViewType.TABLE_WIDGET,
    icon,
    position: 0,
    isCompact: false,
    openRecordIn: ViewOpenRecordIn.SIDE_PANEL,
    fields: columns.map((column, position) => ({
      universalIdentifier: column.id,
      fieldMetadataUniversalIdentifier: column.field,
      position,
      isVisible: true,
      size: column.size,
    })),
    filters: [
      {
        universalIdentifier: filter.id,
        fieldMetadataUniversalIdentifier: filter.field,
        operand: ViewFilterOperand.IS,
        value: '{"selectedRecordIds": [], "isCurrentRecordSelected": true}',
      },
    ],
  });
