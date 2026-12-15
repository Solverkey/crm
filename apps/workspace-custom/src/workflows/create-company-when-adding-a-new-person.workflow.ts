import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineWorkflow, ViewFilterOperand } from 'twenty-sdk/define';

export default defineWorkflow({
  universalIdentifier: '91f6d611-3610-5eb7-9dd5-3c44444b946e',
  name: 'Create company when adding a new person',
  version: {
    trigger: {
      type: 'DATABASE_EVENT',
      nextStepIds: [
        'c30d7cbe-00e0-4966-bc1a-99b0a11a2cca',
      ],
      settings: {
        action: 'upserted',
        fieldUniversalIdentifiers: [
          '20202020-3c51-43fa-8b6e-af39e29368ab',
        ],
        filter: {
          stepFilterGroups: [
            {
              id: '2d9c1f3a-6b4e-4c8a-9f12-7a3b5c6d8e90',
              logicalOperator: 'AND',
            },
          ],
          stepFilters: [
            {
              compositeFieldSubFieldName: 'source',
              fieldMetadataUniversalIdentifier: '91b4c732-ea34-5593-b217-34d2120da23e',
              id: '3e8b2a4c-7c5f-4d9b-8a23-6b4c5d7e9f01',
              operand: ViewFilterOperand.IS_NOT,
              positionInStepFilterGroup: 0,
              stepFilterGroupId: '2d9c1f3a-6b4e-4c8a-9f12-7a3b5c6d8e90',
              stepOutputKey: '{{trigger.properties.after.createdBy.source}}',
              type: 'ACTOR',
              value: '["EMAIL"]',
            },
            {
              compositeFieldSubFieldName: 'source',
              fieldMetadataUniversalIdentifier: '91b4c732-ea34-5593-b217-34d2120da23e',
              id: '4f9c3b5d-8d6a-4e0c-9b34-7c5d6e8f0a12',
              operand: ViewFilterOperand.IS_NOT,
              positionInStepFilterGroup: 1,
              stepFilterGroupId: '2d9c1f3a-6b4e-4c8a-9f12-7a3b5c6d8e90',
              stepOutputKey: '{{trigger.properties.after.createdBy.source}}',
              type: 'ACTOR',
              value: '["CALENDAR"]',
            },
          ],
        },
        objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
      },
      outputSchema: {
        _outputSchemaType: 'RECORD',
        fields: {
          'properties.after.avatarFile': {
            fieldMetadataId: 'c80006ec-8989-4ebb-84b5-035beca5053c',
            icon: 'IconFileUpload',
            isLeaf: true,
            label: 'Avatar File',
            type: 'FILES',
            value: null,
          },
          'properties.after.avatarUrl': {
            fieldMetadataId: '7812b18a-8bfc-4103-812b-adddee82458d',
            icon: 'IconFileUpload',
            isLeaf: true,
            label: 'Avatar',
            type: 'TEXT',
            value: 'My text',
          },
          'properties.after.companyId': {
            fieldMetadataId: 'd0289e22-adc2-458a-8cfc-285a4f0bf7cf',
            icon: 'IconBuildingSkyscraper',
            isLeaf: true,
            label: 'Company Id',
            type: 'UUID',
            value: '123e4567-e89b-12d3-a456-426614174000',
          },
          'properties.after.createdAt': {
            fieldMetadataId: '92c11c2c-a1a2-4a03-ae67-4e8ffad28962',
            icon: 'IconCalendar',
            isLeaf: true,
            label: 'Creation date',
            type: 'DATE_TIME',
            value: '01/23/2025 15:16',
          },
          'properties.after.createdBy': {
            fieldMetadataId: '5952226f-9c5d-46ee-8c7d-1b3faa67bcee',
            icon: 'IconCreativeCommonsSa',
            isLeaf: false,
            label: 'Created by',
            type: 'ACTOR',
            value: {
              context: {
                fieldMetadataId: '5952226f-9c5d-46ee-8c7d-1b3faa67bcee',
                isCompositeSubField: true,
                isLeaf: true,
                label: 'Context',
                type: 'RAW_JSON',
                value: null,
              },
              name: {
                fieldMetadataId: '5952226f-9c5d-46ee-8c7d-1b3faa67bcee',
                isCompositeSubField: true,
                isLeaf: true,
                label: 'Name',
                type: 'TEXT',
                value: 'My text',
              },
              source: {
                fieldMetadataId: '5952226f-9c5d-46ee-8c7d-1b3faa67bcee',
                isCompositeSubField: true,
                isLeaf: true,
                label: 'Source',
                type: 'SELECT',
                value: null,
              },
              workspaceMemberId: {
                fieldMetadataId: '5952226f-9c5d-46ee-8c7d-1b3faa67bcee',
                isCompositeSubField: true,
                isLeaf: true,
                label: 'Workspace Member Id',
                type: 'UUID',
                value: '123e4567-e89b-12d3-a456-426614174000',
              },
            },
          },
          'properties.after.deletedAt': {
            fieldMetadataId: '75a00e48-c7cd-4f63-ae3e-5fb1f6eb36e2',
            icon: 'IconCalendarMinus',
            isLeaf: true,
            label: 'Deleted at',
            type: 'DATE_TIME',
            value: '01/23/2025 15:16',
          },
          'properties.after.emails': {
            fieldMetadataId: 'a0527386-3fa4-4374-9628-bccc51b37365',
            icon: 'IconMail',
            isLeaf: false,
            label: 'Emails',
            type: 'EMAILS',
            value: {
              additionalEmails: {
                fieldMetadataId: 'a0527386-3fa4-4374-9628-bccc51b37365',
                isCompositeSubField: true,
                isLeaf: true,
                label: 'Additional Emails',
                type: 'RAW_JSON',
                value: null,
              },
              primaryEmail: {
                fieldMetadataId: 'a0527386-3fa4-4374-9628-bccc51b37365',
                isCompositeSubField: true,
                isLeaf: true,
                label: 'Primary Email',
                type: 'TEXT',
                value: 'My text',
              },
            },
          },
          'properties.after.id': {
            fieldMetadataId: '9f3bedc6-cf2c-4efb-afbd-de7d8cc7d161',
            icon: 'Icon123',
            isLeaf: true,
            label: 'ID',
            type: 'UUID',
            value: '123e4567-e89b-12d3-a456-426614174000',
          },
          'properties.after.jobTitle': {
            fieldMetadataId: 'bf312474-7ea2-4c98-b693-614711b3e845',
            icon: 'IconBriefcase',
            isLeaf: true,
            label: 'Job Title',
            type: 'TEXT',
            value: 'My text',
          },
          'properties.after.linkedinLink': {
            fieldMetadataId: 'db11e6b8-2c36-4c1e-8f6a-8f3281f6bbb0',
            icon: 'IconBrandLinkedin',
            isLeaf: false,
            label: 'Linkedin',
            type: 'LINKS',
            value: {
              primaryLinkLabel: {
                fieldMetadataId: 'db11e6b8-2c36-4c1e-8f6a-8f3281f6bbb0',
                isCompositeSubField: true,
                isLeaf: true,
                label: 'Primary Link Label',
                type: 'TEXT',
                value: 'My text',
              },
              primaryLinkUrl: {
                fieldMetadataId: 'db11e6b8-2c36-4c1e-8f6a-8f3281f6bbb0',
                isCompositeSubField: true,
                isLeaf: true,
                label: 'Primary Link Url',
                type: 'TEXT',
                value: 'My text',
              },
              secondaryLinks: {
                fieldMetadataId: 'db11e6b8-2c36-4c1e-8f6a-8f3281f6bbb0',
                isCompositeSubField: true,
                isLeaf: true,
                label: 'Secondary Links',
                type: 'RAW_JSON',
                value: null,
              },
            },
          },
          'properties.after.name': {
            fieldMetadataId: '8972928f-c53e-441c-9e20-0f1686fa9aa2',
            icon: 'IconUser',
            isLeaf: false,
            label: 'Name',
            type: 'FULL_NAME',
            value: {
              firstName: {
                fieldMetadataId: '8972928f-c53e-441c-9e20-0f1686fa9aa2',
                isCompositeSubField: true,
                isLeaf: true,
                label: 'First Name',
                type: 'TEXT',
                value: 'My text',
              },
              lastName: {
                fieldMetadataId: '8972928f-c53e-441c-9e20-0f1686fa9aa2',
                isCompositeSubField: true,
                isLeaf: true,
                label: 'Last Name',
                type: 'TEXT',
                value: 'My text',
              },
            },
          },
          'properties.after.phones': {
            fieldMetadataId: '8f9ac8ca-b371-4c19-b9db-75e5af5fd068',
            icon: 'IconPhone',
            isLeaf: false,
            label: 'Phones',
            type: 'PHONES',
            value: {
              additionalPhones: {
                fieldMetadataId: '8f9ac8ca-b371-4c19-b9db-75e5af5fd068',
                isCompositeSubField: true,
                isLeaf: true,
                label: 'Additional Phones',
                type: 'RAW_JSON',
                value: null,
              },
              primaryPhoneCallingCode: {
                fieldMetadataId: '8f9ac8ca-b371-4c19-b9db-75e5af5fd068',
                isCompositeSubField: true,
                isLeaf: true,
                label: 'Primary Phone Calling Code',
                type: 'TEXT',
                value: 'My text',
              },
              primaryPhoneCountryCode: {
                fieldMetadataId: '8f9ac8ca-b371-4c19-b9db-75e5af5fd068',
                isCompositeSubField: true,
                isLeaf: true,
                label: 'Primary Phone Country Code',
                type: 'TEXT',
                value: 'My text',
              },
              primaryPhoneNumber: {
                fieldMetadataId: '8f9ac8ca-b371-4c19-b9db-75e5af5fd068',
                isCompositeSubField: true,
                isLeaf: true,
                label: 'Primary Phone Number',
                type: 'TEXT',
                value: 'My text',
              },
            },
          },
          'properties.after.updatedAt': {
            fieldMetadataId: 'e03397ee-c006-4652-88a7-1224cf0c120b',
            icon: 'IconCalendarClock',
            isLeaf: true,
            label: 'Last update',
            type: 'DATE_TIME',
            value: '01/23/2025 15:16',
          },
          'properties.after.updatedBy': {
            fieldMetadataId: '7b60a628-468d-4c97-b78e-ecf2267e6a3b',
            icon: 'IconUserCircle',
            isLeaf: false,
            label: 'Updated by',
            type: 'ACTOR',
            value: {
              context: {
                fieldMetadataId: '7b60a628-468d-4c97-b78e-ecf2267e6a3b',
                isCompositeSubField: true,
                isLeaf: true,
                label: 'Context',
                type: 'RAW_JSON',
                value: null,
              },
              name: {
                fieldMetadataId: '7b60a628-468d-4c97-b78e-ecf2267e6a3b',
                isCompositeSubField: true,
                isLeaf: true,
                label: 'Name',
                type: 'TEXT',
                value: 'My text',
              },
              source: {
                fieldMetadataId: '7b60a628-468d-4c97-b78e-ecf2267e6a3b',
                isCompositeSubField: true,
                isLeaf: true,
                label: 'Source',
                type: 'SELECT',
                value: null,
              },
              workspaceMemberId: {
                fieldMetadataId: '7b60a628-468d-4c97-b78e-ecf2267e6a3b',
                isCompositeSubField: true,
                isLeaf: true,
                label: 'Workspace Member Id',
                type: 'UUID',
                value: '123e4567-e89b-12d3-a456-426614174000',
              },
            },
          },
        },
        object: {
          fieldIdName: 'properties.after.id',
          icon: 'IconUser',
          isLeaf: true,
          label: 'Person',
          objectMetadataId: '899422ac-bbd7-4678-86ba-7f1247db5a66',
          value: 'A person',
        },
      },
    },
    steps: [
      {
        universalIdentifier: 'c30d7cbe-00e0-4966-bc1a-99b0a11a2cca',
        name: 'Is this a personal email?',
        type: 'CODE',
        nextStepIds: [
          '01f3db05-aae5-4e4b-b361-96684f09c704',
        ],
        input: {
          code: readFileSync(join(__dirname, 'create-company-when-adding-a-new-person', 'is-this-a-personal-email.code.ts'), 'utf8'),
          logicFunctionInput: {
            primaryEmail: '{{trigger.properties.after.emails.primaryEmail}}',
          },
        },
        outputSchema: {
          isPersonal: {
            isLeaf: true,
            label: 'isPersonal',
            type: 'boolean',
            value: true,
          },
        },
      },
      {
        universalIdentifier: '01f3db05-aae5-4e4b-b361-96684f09c704',
        name: 'If business email',
        type: 'FILTER',
        nextStepIds: [
          '1b01193b-8300-4d79-940b-44464bf45505',
        ],
        input: {
          stepFilterGroups: [
            {
              id: '5204d5f5-7b23-428c-9f84-c37971d497d3',
              logicalOperator: 'AND',
            },
          ],
          stepFilters: [
            {
              id: '0e595385-9e18-4869-abfd-cf72952b124c',
              isFullRecord: false,
              operand: ViewFilterOperand.IS,
              positionInStepFilterGroup: 0,
              stepFilterGroupId: '5204d5f5-7b23-428c-9f84-c37971d497d3',
              stepOutputKey: '{{c30d7cbe-00e0-4966-bc1a-99b0a11a2cca.isPersonal}}',
              type: 'boolean',
              value: 'false',
            },
          ],
        },
      },
      {
        universalIdentifier: '1b01193b-8300-4d79-940b-44464bf45505',
        name: 'Extract domain from email',
        type: 'CODE',
        nextStepIds: [
          'becb3acf-79bb-4672-8a42-3696e94957b5',
        ],
        input: {
          code: readFileSync(join(__dirname, 'create-company-when-adding-a-new-person', 'extract-domain-from-email.code.ts'), 'utf8'),
          logicFunctionInput: {
            email: '{{trigger.properties.after.emails.primaryEmail}}',
          },
        },
        outputSchema: {
          domain: {
            icon: 'IconVariable',
            isLeaf: true,
            label: 'domain',
            type: 'string',
            value: 'twenty.com',
          },
          url: {
            icon: 'IconVariable',
            isLeaf: true,
            label: 'url',
            type: 'string',
            value: 'https://twenty.com',
          },
        },
      },
      {
        universalIdentifier: 'becb3acf-79bb-4672-8a42-3696e94957b5',
        name: 'Search Company',
        type: 'FIND_RECORDS',
        nextStepIds: [
          '9d0b6ef2-aad2-4853-92e1-95f2abf10d5b',
        ],
        input: {
          filter: {
            recordFilterGroups: [
              {
                id: '194e151c-cf46-4e8f-a48b-649c36082dfa',
                logicalOperator: 'AND',
              },
            ],
            recordFilters: [
              {
                fieldMetadataUniversalIdentifier: '20202020-0c28-43d8-8ba5-3659924d3489',
                id: 'a9b917a0-5c4c-4e8f-bf91-160d0b888693',
                operand: ViewFilterOperand.CONTAINS,
                recordFilterGroupId: '194e151c-cf46-4e8f-a48b-649c36082dfa',
                subFieldName: 'primaryLinkUrl',
                value: '{{1b01193b-8300-4d79-940b-44464bf45505.domain}}',
              },
            ],
          },
          limit: 25,
          objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
        },
      },
      {
        universalIdentifier: '9d0b6ef2-aad2-4853-92e1-95f2abf10d5b',
        name: 'Find exact company match',
        type: 'CODE',
        nextStepIds: [
          '0c99a900-656a-40e8-977e-5a7357be33b9',
        ],
        input: {
          code: readFileSync(join(__dirname, 'create-company-when-adding-a-new-person', 'find-exact-company-match.code.ts'), 'utf8'),
          logicFunctionInput: {
            companies: '{{becb3acf-79bb-4672-8a42-3696e94957b5.all}}',
            domain: '{{1b01193b-8300-4d79-940b-44464bf45505.domain}}',
          },
        },
        outputSchema: {
          companyId: {
            isLeaf: true,
            label: 'companyId',
            type: 'string',
            value: '00000000-0000-0000-0000-000000000000',
          },
          hasMatch: {
            isLeaf: true,
            label: 'hasMatch',
            type: 'boolean',
            value: true,
          },
        },
      },
      {
        universalIdentifier: '0c99a900-656a-40e8-977e-5a7357be33b9',
        name: 'If a company already exists',
        type: 'IF_ELSE',
        nextStepIds: [],
        input: {
          branches: [
            {
              filterGroupId: 'f5c41047-2a6e-49fb-968a-fa7789a90ee5',
              id: '1344c151-15ff-40e2-a1a3-925fabaf5b1c',
              nextStepIds: [
                'ffdd4271-75d4-4805-b1f8-2167a113c3b2',
              ],
            },
            {
              id: 'fe6dd152-1103-4324-af51-3ff994d1f8a7',
              nextStepIds: [
                'ddafb9db-a94f-40b9-a5c9-becce857edf7',
              ],
            },
          ],
          stepFilterGroups: [
            {
              id: 'f5c41047-2a6e-49fb-968a-fa7789a90ee5',
              logicalOperator: 'AND',
            },
          ],
          stepFilters: [
            {
              id: '290cc6a3-08fd-4be5-b42e-966d0bb90ff7',
              isFullRecord: false,
              operand: ViewFilterOperand.IS,
              positionInStepFilterGroup: 0,
              stepFilterGroupId: 'f5c41047-2a6e-49fb-968a-fa7789a90ee5',
              stepOutputKey: '{{9d0b6ef2-aad2-4853-92e1-95f2abf10d5b.hasMatch}}',
              type: 'boolean',
              value: 'true',
            },
          ],
        },
      },
      {
        universalIdentifier: 'ffdd4271-75d4-4805-b1f8-2167a113c3b2',
        name: 'Attach person to existing company',
        type: 'UPDATE_RECORD',
        nextStepIds: [],
        input: {
          fieldsToUpdate: [
            'companyId',
          ],
          objectRecord: {
            companyId: '{{9d0b6ef2-aad2-4853-92e1-95f2abf10d5b.companyId}}',
          },
          objectRecordId: '{{trigger.properties.after.id}}',
          objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
        },
      },
      {
        universalIdentifier: 'ddafb9db-a94f-40b9-a5c9-becce857edf7',
        name: 'Create a new company',
        type: 'CREATE_RECORD',
        nextStepIds: [
          'd5d5d6e1-391f-4142-83c1-670f7087f079',
        ],
        input: {
          objectRecord: {
            domainName: {
              primaryLinkLabel: '{{1b01193b-8300-4d79-940b-44464bf45505.domain}}',
              primaryLinkUrl: '{{1b01193b-8300-4d79-940b-44464bf45505.url}}',
            },
            name: '{{1b01193b-8300-4d79-940b-44464bf45505.domain}}',
          },
          objectUniversalIdentifier: '20202020-b374-4779-a561-80086cb2e17f',
        },
      },
      {
        universalIdentifier: 'd5d5d6e1-391f-4142-83c1-670f7087f079',
        name: 'Attach person to this company',
        type: 'UPDATE_RECORD',
        nextStepIds: [],
        input: {
          fieldsToUpdate: [
            'companyId',
          ],
          objectRecord: {
            companyId: '{{ddafb9db-a94f-40b9-a5c9-becce857edf7.id}}',
          },
          objectRecordId: '{{trigger.properties.after.id}}',
          objectUniversalIdentifier: '20202020-e674-48e5-a542-72570eee7213',
        },
      },
    ],
  },
});
