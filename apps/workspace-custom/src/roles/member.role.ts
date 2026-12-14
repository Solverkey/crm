import {
  defineRole,
  RowLevelPermissionPredicateGroupLogicalOperator,
  RowLevelPermissionPredicateOperand,
} from 'twenty-sdk/define';

export default defineRole({
  universalIdentifier: '20202020-a8a6-47ae-be79-e3601fa46a8e',
  label: 'Member',
  description: 'Member role',
  icon: 'IconUser',
  canUpdateAllSettings: false,
  canAccessAllTools: true,
  canAccessAllAgentChatChannels: true,
  canBeAssignedToUsers: true,
  canBeAssignedToAgents: false,
  canBeAssignedToApiKeys: false,
  recordsPermissions: {
    canReadAllRecords: true,
    canCreateAllRecords: true,
    canUpdateAllRecords: true,
    canSoftDeleteAllRecords: true,
    canDestroyAllRecords: true,
    objects: [
      {
        objectUniversalIdentifier: 'ce19efb9-710f-45b2-b141-473abbeea60b',
        canReadAllRecords: false,
        canCreateAllRecords: false,
        canUpdateAllRecords: false,
        canSoftDeleteAllRecords: false,
        canDestroyAllRecords: false,
        rowLevelRecordsPermissions: [
          {
            universalIdentifier: '5be13d39-3a35-5c18-8f0c-1197e55648f9',
            canReadRecords: true,
            canCreateRecords: true,
            canUpdateRecords: true,
            canSoftDeleteRecords: true,
            canDestroyRecords: true,
            predicateGroups: [
              {
                universalIdentifier: 'b069dd5c-e129-5139-91fc-408c4dcba77d',
                logicalOperator: RowLevelPermissionPredicateGroupLogicalOperator.AND,
                predicates: [
                  {
                    universalIdentifier: '615946ba-72b8-549b-9f24-db7ac8d085c6',
                    fieldUniversalIdentifier: '49e64b28-bd98-4775-80ea-4781bdd45e35',
                    operand: RowLevelPermissionPredicateOperand.IS_EMPTY,
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        objectUniversalIdentifier: '20202020-491b-4aaa-9825-afd1bae6ae00',
        canReadAllRecords: false,
        canCreateAllRecords: false,
        canUpdateAllRecords: false,
        canSoftDeleteAllRecords: false,
        canDestroyAllRecords: false,
      },
      {
        objectUniversalIdentifier: '20202020-8f1d-4eef-9f85-0d1965e27221',
        canReadAllRecords: false,
        canCreateAllRecords: false,
        canUpdateAllRecords: false,
        canSoftDeleteAllRecords: false,
        canDestroyAllRecords: false,
      },
      {
        objectUniversalIdentifier: '20202020-3f6b-4425-80ab-e468899ab4b2',
        canReadAllRecords: false,
        canCreateAllRecords: false,
        canUpdateAllRecords: false,
        canSoftDeleteAllRecords: false,
        canDestroyAllRecords: false,
      },
      {
        objectUniversalIdentifier: '20202020-849a-4c3e-84f5-a25a7d802271',
        canReadAllRecords: false,
        canCreateAllRecords: false,
        canUpdateAllRecords: false,
        canSoftDeleteAllRecords: false,
        canDestroyAllRecords: false,
      },
      {
        objectUniversalIdentifier: '20202020-ad1e-4127-bccb-d83ae04d2ccb',
        canReadAllRecords: false,
        canCreateAllRecords: false,
        canUpdateAllRecords: false,
        canSoftDeleteAllRecords: false,
        canDestroyAllRecords: false,
      },
      {
        objectUniversalIdentifier: '20202020-bd3d-4c60-8dca-571c71d4447a',
        canReadAllRecords: false,
        canCreateAllRecords: false,
        canUpdateAllRecords: false,
        canSoftDeleteAllRecords: false,
        canDestroyAllRecords: false,
        rowLevelRecordsPermissions: [
          {
            universalIdentifier: '8e8d97be-89a3-5936-ab22-3a77838ebc4d',
            canReadRecords: true,
            canCreateRecords: true,
            canUpdateRecords: true,
            canSoftDeleteRecords: true,
            canDestroyRecords: true,
            predicateGroups: [
              {
                universalIdentifier: 'd968e777-f11c-5906-9f26-2886d32923d1',
                logicalOperator: RowLevelPermissionPredicateGroupLogicalOperator.AND,
                predicates: [
                  {
                    universalIdentifier: '3b571098-9ada-5e90-96b5-115a9e06fd04',
                    fieldUniversalIdentifier: '4d1a84b6-ba6c-5f18-baf6-084aae64eccd',
                    operand: RowLevelPermissionPredicateOperand.IS_EMPTY,
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        objectUniversalIdentifier: '20202020-a1b0-40b0-8ab0-5b6c7d8e9f0a',
        canReadAllRecords: false,
        canCreateAllRecords: false,
        canUpdateAllRecords: false,
        canSoftDeleteAllRecords: false,
        canDestroyAllRecords: false,
      },
    ],
  },
});
