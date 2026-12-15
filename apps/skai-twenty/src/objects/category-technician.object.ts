import {
  defineObject,
  ObjectOpenRecordIn,
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import { CAT_TECH_F, CATEGORY_F, OBJ, REV } from 'src/constants/ids';

// Tabla intermedia: qué técnicos (usuarios de Twenty) atienden cada categoría.
// En la ficha de la categoría se ve como el campo «Técnicos».
export default defineObject({
  universalIdentifier: OBJ.CATEGORY_TECHNICIAN,
  nameSingular: 'categoryTechnician',
  namePlural: 'categoryTechnicians',
  labelSingular: 'Técnico de categoría',
  labelPlural: 'Técnicos de categoría',
  description: 'Usuarios que reciben las tareas de los tickets de una categoría.',
  icon: 'IconUserCog',
  // Se abre en el panel lateral: se consulta desde la tabla de su ficha madre.
  openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  color: 'gray',
  isSearchable: false,
  fields: [
    {
      universalIdentifier: CAT_TECH_F.CATEGORY,
      name: 'category',
      type: FieldType.RELATION,
      label: 'Categoría',
      icon: 'IconTags',
      relationTargetObjectMetadataUniversalIdentifier: OBJ.CATEGORY,
      relationTargetFieldMetadataUniversalIdentifier: CATEGORY_F.TECHNICIANS,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.CASCADE,
      },
    },
    {
      universalIdentifier: CAT_TECH_F.MEMBER,
      name: 'member',
      type: FieldType.RELATION,
      label: 'Técnico',
      icon: 'IconUser',
      relationTargetObjectMetadataUniversalIdentifier:
        STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier,
      relationTargetFieldMetadataUniversalIdentifier: REV.MEMBER_CATEGORIES,
      universalSettings: {
        relationType: RelationType.MANY_TO_ONE,
        onDelete: OnDeleteAction.CASCADE,
      },
    },
  ],
});
