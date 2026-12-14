import {
  defineObject,
  FieldType,
  NumberDataType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { CATEGORY_F, KB_F, OBJ, REV, TICKET_F } from 'src/constants/ids';
import { selectOptions } from 'src/utils/select-options';

export default defineObject({
  universalIdentifier: OBJ.KB_ARTICLE,
  nameSingular: 'kbArticle',
  namePlural: 'kbArticles',
  labelSingular: 'Artículo de conocimiento',
  labelPlural: 'Base de conocimiento',
  description:
    'Preguntas frecuentes, procedimientos y soluciones conocidas. Los publicados y visibles para clientes los consulta el agente de soporte de SKAI.',
  icon: 'IconBook',
  color: 'green',
  fields: [
    {
      universalIdentifier: KB_F.CONTENT,
      name: 'content',
      type: FieldType.TEXT,
      label: 'Contenido',
      description: 'La respuesta o el procedimiento, paso a paso.',
      icon: 'IconAlignLeft',
      isSearchable: true,
    },
    {
      universalIdentifier: KB_F.KEYWORDS,
      name: 'keywords',
      type: FieldType.TEXT,
      label: 'Palabras clave',
      description: 'Sinónimos y términos con los que la gente pregunta (separados por comas).',
      icon: 'IconKey',
      isSearchable: true,
    },
    {
      universalIdentifier: KB_F.STATUS,
      name: 'status',
      type: FieldType.SELECT,
      label: 'Estado',
      icon: 'IconProgressCheck',
      defaultValue: "'DRAFT'",
      options: selectOptions([
        ['DRAFT', 'Borrador', 'gray'],
        ['PUBLISHED', 'Publicado', 'green'],
        ['ARCHIVED', 'Archivado', 'red'],
      ]),
    },
    {
      universalIdentifier: KB_F.VISIBILITY,
      name: 'visibility',
      type: FieldType.SELECT,
      label: 'Visibilidad',
      description: 'Interno: solo técnicos; el agente de SKAI no lo cuenta a los clientes.',
      icon: 'IconEye',
      defaultValue: "'PUBLIC'",
      options: selectOptions([
        ['PUBLIC', 'Clientes y agente SKAI', 'green'],
        ['INTERNAL', 'Solo técnicos', 'orange'],
      ]),
    },
    {
      universalIdentifier: KB_F.USE_COUNT,
      name: 'useCount',
      type: FieldType.NUMBER,
      label: 'Veces usado',
      description: 'Cuántas veces lo ha servido el agente de SKAI o se ha enlazado a un ticket.',
      icon: 'IconChartBar',
      isAuditLogged: false,
      defaultValue: 0,
      universalSettings: { dataType: NumberDataType.INT, decimals: 0 },
    },
    {
      universalIdentifier: KB_F.CATEGORY,
      name: 'category',
      type: FieldType.RELATION,
      label: 'Categoría',
      icon: 'IconTag',
      relationTargetObjectMetadataUniversalIdentifier: OBJ.CATEGORY,
      relationTargetFieldMetadataUniversalIdentifier: CATEGORY_F.KB_ARTICLES,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
      },
    },
    {
      universalIdentifier: KB_F.COMPANY,
      name: 'company',
      type: FieldType.RELATION,
      label: 'Solo para la cuenta',
      description:
        'Vacío: vale para todos los clientes. Con cuenta: solo se le muestra a esa cuenta (su centralita, sus equipos…).',
      icon: 'IconBuildingSkyscraper',
      relationTargetObjectMetadataUniversalIdentifier:
        STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
      relationTargetFieldMetadataUniversalIdentifier: REV.COMPANY_KB_ARTICLES,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.SET_NULL,
      },
    },
    {
      universalIdentifier: KB_F.TICKETS,
      name: 'tickets',
      type: FieldType.RELATION,
      label: 'Tickets resueltos con este artículo',
      icon: 'IconLifebuoy',
      relationTargetObjectMetadataUniversalIdentifier: OBJ.TICKET,
      relationTargetFieldMetadataUniversalIdentifier: TICKET_F.KB_ARTICLE,
      universalSettings: { relationType: RelationType.ONE_TO_MANY },
    },
  ],
});
