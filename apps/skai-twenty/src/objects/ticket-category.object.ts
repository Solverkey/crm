import { defineObject, FieldType, NumberDataType, RelationType } from 'twenty-sdk/define';

import { CAT_TECH_F, CATEGORY_F, KB_F, OBJ, TICKET_F } from 'src/constants/ids';

export default defineObject({
  universalIdentifier: OBJ.CATEGORY,
  nameSingular: 'ticketCategory',
  namePlural: 'ticketCategories',
  labelSingular: 'Categoría de soporte',
  labelPlural: 'Categorías de soporte',
  description:
    'Clasificación de tickets y artículos (Telefonía, Correo, Red, Impresoras…) con sus tiempos de SLA.',
  icon: 'IconTags',
  color: 'gray',
  fields: [
    {
      universalIdentifier: CATEGORY_F.TECHNICIANS,
      name: 'technicians',
      type: FieldType.RELATION,
      label: 'Técnicos',
      description:
        'Usuarios que reciben la tarea de cada ticket nuevo de esta categoría. La resuelve cualquiera de ellos.',
      icon: 'IconUserCog',
      relationTargetObjectMetadataUniversalIdentifier: OBJ.CATEGORY_TECHNICIAN,
      relationTargetFieldMetadataUniversalIdentifier: CAT_TECH_F.CATEGORY,
      universalSettings: {
        relationType: RelationType.ONE_TO_MANY,
        junctionTargetFieldUniversalIdentifier: CAT_TECH_F.MEMBER,
      },
    },
    {
      universalIdentifier: CATEGORY_F.DESCRIPTION,
      name: 'description',
      type: FieldType.TEXT,
      universalSettings: { displayedMaxRows: 4 },
      label: 'Descripción',
      icon: 'IconFileDescription',
    },
    {
      universalIdentifier: CATEGORY_F.RESPONSE_HOURS,
      name: 'responseHours',
      type: FieldType.NUMBER,
      label: 'SLA respuesta (horas)',
      description: 'Vacío: se usa el valor por defecto de la app según la prioridad.',
      icon: 'IconClockExclamation',
      universalSettings: { dataType: NumberDataType.FLOAT, decimals: 1 },
    },
    {
      universalIdentifier: CATEGORY_F.RESOLUTION_HOURS,
      name: 'resolutionHours',
      type: FieldType.NUMBER,
      label: 'SLA resolución (horas)',
      icon: 'IconClockCheck',
      universalSettings: { dataType: NumberDataType.FLOAT, decimals: 1 },
    },
    {
      universalIdentifier: CATEGORY_F.TICKETS,
      name: 'tickets',
      type: FieldType.RELATION,
      label: 'Tickets',
      icon: 'IconLifebuoy',
      relationTargetObjectMetadataUniversalIdentifier: OBJ.TICKET,
      relationTargetFieldMetadataUniversalIdentifier: TICKET_F.CATEGORY,
      universalSettings: { relationType: RelationType.ONE_TO_MANY },
    },
    {
      universalIdentifier: CATEGORY_F.KB_ARTICLES,
      name: 'kbArticles',
      type: FieldType.RELATION,
      label: 'Artículos',
      icon: 'IconBook',
      relationTargetObjectMetadataUniversalIdentifier: OBJ.KB_ARTICLE,
      relationTargetFieldMetadataUniversalIdentifier: KB_F.CATEGORY,
      universalSettings: { relationType: RelationType.ONE_TO_MANY },
    },
  ],
});
