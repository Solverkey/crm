import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

export default defineField({
  universalIdentifier: '557b2dda-80aa-45a6-a214-7d5f8bf76cb7',
  type: FieldType.RELATION,
  name: 'casos',
  label: 'Tickets',
  description: 'Tickets de soporte vinculados a esta ficha.',
  icon: 'IconTicket',
  options: null,
  defaultValue: null,
  isUIEditable: true,
  isNullable: true,
  isUnique: false,
  isSearchable: false,
  isAuditLogged: true,
  isLabelSyncedWithName: false,
  objectUniversalIdentifier: '20202020-9549-49dd-b2b2-883999db8938',
  relationTargetFieldMetadataUniversalIdentifier: 'f1b026ea-258e-49aa-8c12-0b9340645529',
  relationTargetObjectMetadataUniversalIdentifier: '054ca417-babd-4928-a424-db29d73ed093',
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
