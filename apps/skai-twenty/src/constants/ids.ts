// Identificadores universales (UUID v4) de la app. Son estables: no los cambies.

// Objeto estándar de Twenty «Workspace Member» (usuarios del CRM).
export const STD_OBJ = {
  WORKSPACE_MEMBER: '20202020-3319-4234-a34c-82d5c0e881a6',
} as const;

export const OBJ = {
  TICKET: '921fd0f4-6843-428b-b34e-58c4be759928',
  FOLLOWUP: '4bb38fc2-38c4-473d-82af-47cec63bc3ae',
  CATEGORY: 'cb4bac39-19ab-4138-ac7f-7660ee1be0d0',
  KB_ARTICLE: '4760900c-c04e-45de-af1d-b8b2d174a596',
  SKAI_MESSAGE: 'bed6613c-6b73-4492-9a79-a92f5db6d8e7',
  // Tablas intermedias (varios a varios con los miembros del workspace).
  CATEGORY_TECHNICIAN: 'db59a0ab-f284-4ab9-b807-bbfed88dac96',
  TASK_TECHNICIAN: '6e030fad-1fa1-4457-91f1-9c747be281b4',
  // Verificación de identidad con WatchGuard AuthPoint (push / OTP).
  IDENTITY_VERIFICATION: '1bc99db0-3296-48a6-89a6-9c7f2e0a6edb',
  // Imputación de horas (cronómetro o manual) de las tareas.
  TIME_ENTRY: 'dd761a52-7b2c-407f-9bb3-2a862415fc18',
} as const;

export const TIME_F = {
  STARTED_AT: '318f4141-dd4b-41fd-8fc1-a63b3014d90b',
  ENDED_AT: 'a29cbf3c-3fe3-4b68-826e-9d1e37b8e4ad',
  MINUTES: 'bd8901e3-71a7-4f2a-a657-c9e178629b2e',
  HOURS: '738fe558-1b52-47b6-9a00-9f761118075d',
  IS_RUNNING: '0c0c232b-164b-4a2d-badb-6eb1754f1347',
  SOURCE: 'ca796088-7de7-4b80-a674-acf758bb73fa',
  TASK: '0cf9b391-7b5d-41e0-8da9-a159907a89cc',
  TICKET: 'e1406ab8-32f0-4ada-a083-6554c3bbe42d',
  COMPANY: 'f572cc0d-9e14-4c1c-a0c4-ca83248df84a',
  TECHNICIAN: '8501257a-ac8c-44c8-9057-12cb5be3ce42',
} as const;

export const VERIF_F = {
  METHOD: 'e6585600-43e2-40bf-a034-a02725d5aba7',
  STATUS: '34c66fce-50a0-4ee2-91dc-48bd5a240261',
  LOGIN: 'c64dd997-e930-4c44-94cd-610e35b18c9a',
  TRANSACTION_ID: 'fbac5d44-02f1-408c-8b7d-aa78b66f3620',
  CHANNEL: '8e7e3b40-b97c-4e89-8e60-2974e16850df',
  DETAIL: '11064d41-a35f-4b34-b113-a7bee8383d03',
  RESOLVED_AT: 'b0aa3809-fbd7-4b4c-8e1f-c26a27836a56',
  PERSON: '5501ca1e-bd34-43f1-ba4b-b43238d3da47',
} as const;

// Campos que la app añade al Contacto estándar de Twenty.
export const PERSON_F = {
  AUTHPOINT_LOGIN: '453ee3d9-db00-4e98-9864-a4caadb040e5',
  NOTIFY_CHANNEL: '905605c4-1db5-4ce8-bcfa-d2f974468095',
} as const;

// Campos que la app añade a la Empresa estándar de Twenty.
export const COMPANY_F = {
  NOTIFY_CHANNEL: 'e117e3e6-75fc-4685-aac4-8bb67f56db7c',
} as const;

export const TICKET_F = {
  REFERENCE: 'e7da58bb-0cbc-4caa-bf3d-9a7cb7c27a37',
  NUMBER: 'accb2698-9448-47dd-bb8a-4ac0f6092a01',
  DESCRIPTION: 'b61702bc-ce4e-4c09-aa68-3e782fe85bf6',
  STATUS: 'b5e4524a-ee9d-485c-9d60-18f6d9fd8ee3',
  TYPE: '8a15be8e-40a5-4154-b1c5-ca8d9327f103',
  URGENCY: 'cdaaf8cd-9c26-4223-bb07-5b0d79e9eb94',
  IMPACT: '09035ba5-c8b9-41fd-8fe4-4a8c436bbead',
  PRIORITY: '96d27eec-d5a9-44c0-9e36-9fc4c4dac5d8',
  CHANNEL: '16f9a640-7ef7-4975-809f-32ae35a69211',
  SLA_RESPONSE_DUE: '411b2486-13ae-4c04-8d8d-00ae70826494',
  SLA_RESOLUTION_DUE: 'c1a268d9-55f3-4888-9b13-066a03a6976e',
  FIRST_RESPONSE_AT: '368cb906-47ea-4b11-afa9-2dc512e3dd4e',
  RESOLVED_AT: '3c00aeba-4919-465d-bc76-da2e600ed086',
  CLOSED_AT: 'c46e134b-b2b7-4a17-844e-089157f6ff45',
  SLA_STATUS: 'cd5a0952-185f-4d4b-8ded-c3fe8655510b',
  RESOLUTION: '4225c164-153f-42d9-862e-f7193c6a3395',
  SATISFACTION: 'afd48dd1-b213-43dd-b170-57a4261e3a20',
  SATISFACTION_COMMENT: 'cd0b7471-34f6-40cc-a644-deb717040160',
  NOTIFY_REQUESTER: 'e0082c2f-ea16-46b0-b023-5ea95da01c41',
  EXTERNAL_REF: '7935f942-66fd-4454-8409-06199fa9fe93',
  COMPANY: '95a5ad89-921a-4319-97d3-4e1a27032106',
  PERSON: 'cd711f77-c255-4abb-bb1a-33fff996e4a0',
  ASSET: '6d3403b9-af14-4763-bc05-8c9ae0c2ad5f',
  ASSIGNEE: '9eb25590-0a90-467a-b383-a52ab0e15c7f',
  CATEGORY: '7685870d-113b-470f-95d6-6437e9d31574',
  KB_ARTICLE: '9c429c34-ac2a-43d4-82b4-df9082b95548',
  FOLLOWUPS: '0c537d25-7b78-4250-bf2d-8e6c0cd587cd',
  SKAI_MESSAGES: 'cc21824f-33e9-4619-be6e-5bfa908f31bd',
  RESOLVED_BY: '21f1003a-7532-401e-b7d7-02c906730f8b',
  TASKS: '211477c8-195d-458f-a9b4-52fe1dd824a6',
  TIME_ENTRIES: 'b4d82476-5886-4601-9ca6-7f01b0a1a900',
  TIME_SPENT_HOURS: '70ef649a-7edd-4a38-82f7-2de04a6c92c0',
} as const;

export const FOLLOWUP_F = {
  BODY: 'bc589577-acf8-4452-83ef-03d15c975508',
  KIND: 'b30123ff-b89a-4b5c-b079-8730ab3524ca',
  SOURCE: 'f5f7d45a-d933-4ae3-9e79-7d70733375b7',
  TIME_SPENT: '69e19aa7-f244-43d8-a41b-e0949a95fc13',
  TICKET: '8b22284a-e5c8-4d54-bec4-01ffa8089212',
  NOTIFIED: '12aefaa4-633e-49a2-bdf2-51b9a30f18bb',
} as const;

export const CATEGORY_F = {
  DESCRIPTION: 'e8cab226-ac40-496a-a3f3-fbcb2a96ae4f',
  RESPONSE_HOURS: 'a63fdf57-7f86-4871-a0c0-26b4f93b90a8',
  RESOLUTION_HOURS: 'a65b69d3-e895-4cb8-986a-0c46d4d51dd5',
  TICKETS: '13e23796-49ed-477a-853b-7b01e1c7021b',
  KB_ARTICLES: 'e7099d95-4d44-4ebe-aff3-30a1f00d234a',
  TECHNICIANS: '778aefc9-1ebd-4e3a-8ee4-5ce138418d94',
} as const;

// Técnico de una categoría (categoría ↔ miembro del workspace).
export const CAT_TECH_F = {
  CATEGORY: '3c946297-5a69-44cc-845d-49e121dbe3b2',
  MEMBER: '36d4b1ae-7f8f-4c26-80b7-981b70ddd701',
} as const;

// Técnico de una tarea (tarea ↔ miembro del workspace).
export const TASK_TECH_F = {
  TASK: '3aab86ee-8d21-4338-935b-79dc567b024d',
  MEMBER: '225a18ce-54b4-4bb8-be0f-f3410d62fd9f',
} as const;

// Campos que la app añade a la Tarea estándar de Twenty.
export const TASK_F = {
  TICKET: 'a3c9410f-85da-48e7-879a-cd7050332bec',
  TECHNICIANS: 'f7314fc5-7895-4bea-adbd-094312779292',
  RESOLUTION: 'ba60cec5-0035-47a9-9671-54d8753c6643',
  COMPLETED_BY: 'c19eca91-7d58-4f4b-b0fc-c6be2e9a7cb3',
  COMPLETED_AT: 'bf396b9c-3d3b-48d6-be49-0db1fff56189',
  TIME_ENTRIES: 'a8744397-b56f-4b2a-852a-7b58feed8a78',
  TIME_SPENT_HOURS: '9823ed13-f4b8-460a-83c6-e8af0af71534',
} as const;

export const KB_F = {
  CONTENT: 'f241eadc-fbbe-43de-94b4-dc402ba1a091',
  KEYWORDS: '29645125-512d-4fd3-b4d6-49cffb4f77dc',
  STATUS: '999f6a1b-a51d-4864-81bb-df7757b22073',
  VISIBILITY: '07ff2849-918e-4cac-b392-6f4a0b97a77d',
  USE_COUNT: '81dba86f-e732-40d6-b500-a0a5d0e81809',
  CATEGORY: '35568ba6-cb32-4603-9be4-6735c7f99431',
  COMPANY: '87392211-84ed-4944-90b1-2e5bc15bd06a',
  TICKETS: '69c002f8-6ffe-47f1-baac-2a19be1af091',
  ARTICLE_TYPE: 'fba9bc28-533b-4a46-aaed-4da09f925718',
  SOURCE_URL: '3bd507fa-e3bc-4c9c-a3f3-c05ea0618705',
  PRODUCT: 'e999d818-61bc-4983-9abf-8009bd0394a8',
  ASSET: '3a0bb9cf-8c24-44cd-95ce-cb6ce0137d39',
} as const;

export const MSG_F = {
  CHANNEL: 'bc83b6af-753e-4478-aaa4-bed8e8e2efc4',
  DESTINATION: '52269c96-edb2-451f-9de3-dda10ce12c43',
  BODY: 'be873115-cda6-4f5c-b5ae-769e2df028fc',
  STATUS: 'd391a4c8-b3b9-4c4e-9b19-26c86d6518ac',
  PURPOSE: '1fe6eeb4-391e-4578-b9d5-8a7bd728e755',
  CAMPAIGN_ID: '76f81627-54a1-450c-a955-3b7ff0089035',
  LAUNCH_ID: 'c2f21d84-a727-4936-b112-f22e94b94e2a',
  SKAI_STATUS: '08a38825-d895-401b-9e9b-91da886d9ca1',
  DELIVERY_STATUS: '110a0560-d114-400a-a496-f53df292df9e',
  OUTCOME: '2df2ae3c-425c-476b-81bd-ce12649e5d1b',
  ERROR_MESSAGE: 'c7b112a3-95eb-4a75-99cb-069153c837b9',
  DISPATCHED_AT: '46334e47-fc0c-4327-88f5-cae12bb57b55',
  LAST_SYNC_AT: 'be80d36a-6ab9-40f8-9bd1-1da433a030e4',
  VARIABLES: '61c3c86d-fb17-48a5-b88a-ebdecfd3abdf',
  PERSON: 'c20abab8-97b1-4cae-9044-ec1578feaceb',
  COMPANY: '4378a513-4270-4b6c-bb69-625fd0f99b8f',
  TICKET: '84fa88a4-78fa-4337-a577-88a5fbcdd569',
  THREAD_EXTERNAL_ID: '9bd66618-d431-43f9-a16d-ede2d58cb7a3',
  FROM_CHANNEL: '910fae42-dc34-4013-b041-b33e552f8b92',
  // Ficha desde la que se escribió (pestaña SKAI de tratos, presupuestos y tareas).
  OPPORTUNITY: '117a61dd-f1ae-45af-8dc5-ba06d12258da',
  QUOTE: '14726372-d1c8-417c-9c9b-7c91a4225298',
  TASK: 'e8e7980e-abeb-48bb-8e6a-eaaa97c98155',
} as const;

export const REV = {
  COMPANY_TICKETS: '543cdd23-5f9c-43e2-9985-ae50108fd0b0',
  PERSON_TICKETS: 'e4394411-b662-4421-a9ca-584653775001',
  ASSET_TICKETS: 'c5386697-cd67-46da-88a2-200eed80ad20',
  MEMBER_ASSIGNED_TICKETS: 'bf9fc4de-ce83-4ad2-aee1-c7ee3d450a88',
  COMPANY_KB_ARTICLES: 'bde3c124-66ff-4495-bf0a-1e1ccf156e24',
  PERSON_SKAI_MESSAGES: '1a8442a2-7e02-4360-839c-cc489e507930',
  COMPANY_SKAI_MESSAGES: '32c3fb1f-3d26-41bb-83f9-012688a092bf',
  OPPORTUNITY_SKAI_MESSAGES: '7fef2d47-c117-4872-ad91-bc4c4660d32b',
  QUOTE_SKAI_MESSAGES: '6eb25a4e-bc7c-44b9-9801-1b53acd70fe3',
  TASK_SKAI_MESSAGES: 'aa9f9bec-b7c4-435b-a909-7cc29b019e42',
  PRODUCT_KB_ARTICLES: '3c051f72-afae-489b-91b4-93f02feb464d',
  ASSET_KB_ARTICLES: 'ca51381d-2bc8-4f65-b03e-2fea5ace0efb',
  MEMBER_CATEGORIES: 'd88c4722-d1ce-4ac2-b23c-247f056a498f',
  MEMBER_SUPPORT_TASKS: 'c2f3a08b-357a-47c6-b69b-bc97d974d0db',
  MEMBER_COMPLETED_TASKS: '516b6d9d-4bb5-4b06-b838-9023a4fb41f5',
  MEMBER_RESOLVED_TICKETS: 'c577bc21-f14e-4f7b-a9e0-94e28d29680b',
  PERSON_IDENTITY_VERIFICATIONS: 'd8fce4f8-8c2d-4587-9d62-e80f9d0c8b20',
  COMPANY_TIME_ENTRIES: '560153a7-6ddb-4bb2-bf52-c0412a5bd3ee',
  MEMBER_TIME_ENTRIES: '74cdb2ce-b3b6-4857-aade-a5817392bf4a',
} as const;

export const FN = {
  TOOL_SKAI_CHANNEL_STATUS: 'c33f1801-9633-4f7e-8307-09b53df5e2e8',
  SKAI_CHANNEL_IDENTIFY: 'b932245f-97d5-4420-8c13-176f56a610e0',
  SKAI_CHANNEL_CONNECT: '1fa7d2bf-4602-447c-8f9f-0736e1db3930',
  SKAI_CHANNEL_DISCONNECT: 'c7cac144-0193-456f-b241-d278893b3097',
  SKAI_CHANNEL_START: '77a105ec-759f-441a-9517-96bb0e88d4ba',
  SKAI_CHANNEL_SEND: '80dcf147-0794-4cc4-9d22-d3539db7b81f',
  TICKET_AUTOMATION: '55bed578-e49d-4848-a457-1267a22d1525',
  FOLLOWUP_AUTOMATION: 'b3351a11-72b8-4d67-afc7-e94626ec1d01',
  SKAI_SEND: '9d92474d-0624-48c1-8da7-b14d4d4afb2e',
  SKAI_SYNC: '053f17d4-f5a2-4561-8844-89b3b8644059',
  SLA_CRON: 'e92e1f21-74e5-4989-a81b-b70d08d064e2',
  MCP_ROUTE: 'bae67d99-4e31-4fd0-b073-e6111cfcf383',
  INHERIT_BASE: '2d0dd8a4-296a-4f75-bff3-3a78045ced8a',
  TASK_AUTOMATION: '309350ad-596b-461e-ad56-dce9d26c05ff',
  MEMBER_DEFAULTS: '64481f81-a0d3-4b5c-bf86-b11a743eb299',
  TIME_ENTRY_AUTOMATION: '60ebabdd-133d-4a0a-a67b-c525eef6dba8',
  // Herramientas de horas para la IA y el MCP de Twenty.
  TOOL_TIME_REPORT: '6f1bf1c9-b00f-4cde-b7dc-fc9bd3c9378c',
  TOOL_LOG_TIME: 'b74a1379-d0e9-49ef-8cda-2953c154189b',
  TOOL_START_TIMER: 'ae3b4577-1963-4a9d-9e81-b191f9259ce0',
  TOOL_STOP_TIMER: '0cebf715-de44-4324-9892-19b6344ad130',
} as const;

export const VAR = {
  SKAI_API_URL: 'dd325669-a9eb-4c85-a263-66d2d75cfd30',
  SKAI_API_KEY: '51dfdf19-1df5-458f-b2fa-08bc8117c335',
  SKAI_AGENT_ID: '7b1388af-7f80-4e9d-b227-28f75d36adb5',
  SKAI_CAMPAIGN_WHATSAPP: 'dd84a015-b493-4562-89e2-b26ec49d8960',
  SKAI_CAMPAIGN_EMAIL: '92b61548-e040-4886-a0d5-4a98383af055',
  SKAI_CAMPAIGN_VOICE: 'b8bc0f20-aaed-4e96-a06e-f2aeb10d6d81',
  SKAI_DEFAULT_CHANNEL: '317e3a44-ff21-4e23-91ca-75600eb7fef3',
  SKAI_AUTO_NOTIFY: '5ef41552-7b8e-4e71-9e58-0f048cc0a148',
  SLA_DEFAULT_RESPONSE_HOURS: 'd03a0bd3-8a81-4619-bc94-c7cfd68c5e43',
  SLA_DEFAULT_RESOLUTION_HOURS: '0fceeb7e-4957-4abb-ac61-a7a1a20bad07',
  DEFAULT_COUNTRY_CODE: '4574c149-c61e-4466-92fb-74906d7712af',
  WATCHGUARD_ACCESS_ID: 'c566bf40-0d51-4879-b82b-218fa1a39112',
  WATCHGUARD_ACCESS_PASSWORD: '2f0c4764-3f9f-4a93-baf2-494fc5429eb6',
  WATCHGUARD_API_KEY: '0fab6350-1ca8-4527-b83b-59d7f44e3822',
  WATCHGUARD_ACCOUNT_ID: 'f2bbec7f-cd8e-40a0-bce5-0de41908e29b',
  WATCHGUARD_API_URL: '18fb7c51-b5e8-43ac-b369-de87d2fa053c',
  AUTHPOINT_RESOURCE_ID: '8c1093ed-020d-4ad7-8dcc-a05e97a06cd5',
} as const;

export const NAV = {
  FOLDER: 'f40d741c-a889-4dcd-95d6-66d5d6c8ddf1',
  TICKETS: '60717948-8e30-48ab-bb38-7e0f77a94727',
  KANBAN: '1625e110-ebeb-4b45-a636-8e2287ea1bcc',
  KB: '4f50da8d-6bc5-4430-b1b7-edd97ff24c46',
  CATEGORIES: '5330787d-8de3-4c3e-9e44-ba5e6f220671',
  MESSAGES: 'fa82deb2-fe26-4463-b621-cfcdbfe050c6',
  FOLLOWUPS: '6fc0ab33-51f3-4a14-94f0-ae256e01ba35',
  MANUALS: 'e7dc7e81-fd96-4649-86de-75391cd06750',
  KNOWN_ISSUES: '4dace7e9-079d-4cea-bf06-4dfe3e909c38',
  SUPPORT_TASKS: '7e5068c7-6b87-4f9c-9e36-eaa1fda6bb9a',
  IDENTITY_VERIFICATIONS: '84d45c38-0074-4f65-91e1-ed122444a583',
  TIME_ENTRIES: 'f27ef7c4-4b02-4e38-a557-580dd2912b51',
  TIME_REPORT: '77128b22-6349-476e-8560-b81c7ce64a22',
} as const;

export const VIEW = {
  OPEN_TICKETS: 'a27b6c9a-1889-497b-aef2-68b87a8469a2',
  TICKETS_KANBAN: '3eabd505-85a5-4448-b1cb-7cb27a48ef77',
  PUBLISHED_KB: '248602a1-3543-421a-9869-2e85b52609ba',
  PENDING_MESSAGES: '97e5aa7c-a695-4bc2-b661-678ab21a4395',
  MANUALS: 'b041bb05-abc1-409b-8e96-f24394c0331a',
  KNOWN_ISSUES: 'c93a9e02-8bb5-4bf9-aff9-09fa3df37300',
  SUPPORT_TASKS: 'c400ba39-12ee-4392-b395-ff182606805d',
  IDENTITY_VERIFICATIONS: '810af767-1c36-4051-b2c7-6f5d9b5b550d',
  TIME_ENTRIES: '8a899062-6fda-4104-a438-5aca53d18e5b',
  // Vistas de las tablas de registros relacionados de las fichas (RT = related table).
  RT_PERSON_TICKETS: 'be497ae3-684f-4dc2-9d1c-6a77a8f4f737',
  RT_COMPANY_TICKETS: 'db58a6b1-2825-444d-a3b1-6fa2fc4fcdd6',
  RT_ASSET_TICKETS: 'ee637afd-640f-48ba-bfff-6150cd80fb5d',
  RT_CATEGORY_TICKETS: 'bab5a735-19aa-4542-86a4-44089991c9f2',
  RT_KB_TICKETS: 'eaf9ae2e-1fba-4f29-b64b-0a5387d644dc',
  RT_PERSON_MESSAGES: '716880a2-6f1e-4f92-897e-ff5b120cbf5e',
  RT_COMPANY_MESSAGES: '6c935a27-66fe-470e-9bad-119162e05af4',
  RT_TICKET_MESSAGES: '413092e7-932e-40f4-b00b-d2bc00148ac4',
  RT_COMPANY_KB: 'aa788c51-128c-4c73-a6c8-6ef18fb94ab8',
  RT_ASSET_KB: 'c36e0664-799a-4843-8233-9e7868cf661b',
  RT_CATEGORY_KB: '75ba6969-fcc8-4384-b329-6461301dd887',
  RT_TICKET_FOLLOWUPS: '85247467-7359-45ab-8445-339d9d15f7cc',
  RT_CATEGORY_TECHNICIANS: 'a9e73b8b-1377-4def-964f-bc6c115033fb',
  RT_PERSON_VERIFICATIONS: '66f49de1-3c57-4f2d-b413-38d0449414b8',
} as const;

export const RULE = {
  TASK_NEEDS_RESOLUTION: 'e915770e-4029-438c-b8a9-c6d408338fcf',
} as const;

// Pestañas "Soporte" que la app añade a las fichas de Cuenta, Contacto y Activo.
export const TAB = {
  COMPANY_SUPPORT: '7eaefbc1-f266-4fe9-9aa0-bcd0519e3fa0',
  PERSON_SUPPORT: '2dc5b5c2-a02a-4337-8170-6c7111908224',
  ASSET_SUPPORT: '3de482cf-4079-4035-b79e-8a7ee3e027c9',
  // Pestañas con el editor grande de los textos largos.
  KB_CONTENT_EDITOR: '465dd5b6-1953-4057-afb9-c7345a408a76',
  TICKET_TEXT_EDITOR: 'e398b786-8f0f-4d87-b3a2-5074b1e9ec05',
  FOLLOWUP_BODY_EDITOR: '42971cfc-b727-440d-ac7f-54944e4348c0',
  TASK_RESOLUTION_EDITOR: '8c002665-4666-44b1-8a90-272857002d32',
  // Cronómetro e imputación de horas de la tarea.
  TASK_TIME: '0f3523f8-8621-4456-b3d1-315fe578b8bd',
  // Tablas de registros relacionados a todo el ancho.
  TICKET_FOLLOWUPS: '760b7548-4f36-4246-aacd-91e6827aa0a5',
  CATEGORY_RELATED: '5cdc6eb8-d60c-4954-97a1-51d8198e24ec',
  KB_TICKETS: 'bce05286-c102-4905-ad1c-cadf2c960ea3',
  // Pestaña «SKAI»: conversación por WhatsApp, correo y llamada.
  SKAI_PERSON: 'ec94556b-0267-47f0-8304-57bdd2764260',
  SKAI_COMPANY: '3344248b-0185-43cb-b17c-cb18c79c3760',
  SKAI_OPPORTUNITY: '7193511d-291c-4c62-80dc-544a36597783',
  SKAI_QUOTE: '2c673a1a-8126-4653-9ff8-7903f99091d3',
  SKAI_TASK: '23e54d27-a68e-4d26-8f65-e8aa44abd6aa',
  SKAI_TICKET: '1bf2a4dc-44b8-4cf3-8c8c-588d0b1ef15a',
} as const;

export const WIDGET = {
  COMPANY_TICKETS: 'cb398ad9-72e9-498a-9a94-837db067d3df',
  COMPANY_MESSAGES: '0468fab7-7680-4880-a21f-5bb2e0098127',
  COMPANY_KB: 'f4854dc8-8fdd-404c-96e9-34f2f86963c9',
  PERSON_TICKETS: 'd8237e36-cd88-4439-8c51-d176acdaa316',
  PERSON_MESSAGES: '37fcf83e-c471-4526-bb27-82b7ea46fd59',
  ASSET_TICKETS: '4e522518-0be6-4b07-9829-3c6f3878b3d4',
  ASSET_KB: 'c892810f-676c-49e6-9f62-a2277ae90194',
  KB_CONTENT_EDITOR: '25861b90-99a5-436e-9aa4-7c99142879cb',
  TICKET_TEXT_EDITOR: 'f1d239fb-d703-48ca-afac-b1eeae861640',
  FOLLOWUP_BODY_EDITOR: '359202e6-5183-4776-959b-84ff586ee250',
  TASK_RESOLUTION_EDITOR: 'a7a5b673-84fc-4eaa-ad75-6a28a39dbff0',
  TASK_TIME: 'e34e748a-05cc-40f8-ab66-4665b8e4d53a',
  TIME_REPORT: '6cb2b8b5-57e5-4e94-b019-8fc6db701db2',
  PERSON_VERIFICATIONS: '462f68ca-6513-42e1-ba09-3a6a443bab40',
  TICKET_FOLLOWUPS: 'cae7ff20-064f-42e6-9393-4ed8f3b8c607',
  TICKET_MESSAGES: '967976af-4b16-4078-aa52-fafd93f6fd22',
  CATEGORY_TECHNICIANS: '9a00bff6-218b-49c8-9224-70f7cf9b7f63',
  CATEGORY_TICKETS: '7c26a6a7-a474-401f-b2f4-01f548de409a',
  CATEGORY_KB: '782dace4-1512-4b77-9fb1-fa845fe466c3',
  KB_TICKETS: '2d168004-ef09-488f-9e46-18b1901bd4d1',
  SKAI_PERSON: 'a0f0b21c-6513-4228-9d60-cbeab240329a',
  SKAI_COMPANY: 'aeb32699-a610-410e-b3d5-60e82a08e5c9',
  SKAI_OPPORTUNITY: '669fbb9b-b459-49a2-9625-09730585f1c7',
  SKAI_QUOTE: '2073d291-a41a-44ea-9dea-607331420d58',
  SKAI_TASK: 'c106661f-9a4e-4fb2-887c-b2ffd7960811',
  SKAI_TICKET: '6b715d43-6204-433d-ad50-953ab29817ef',
} as const;

export const FRONT = {
  // Pestaña «SKAI» (conversación por WhatsApp, correo y llamada).
  SKAI_THREAD: '6012ae44-e7e2-4b59-890a-410c3c3111e0',
  // Editores grandes de texto largo (una pestaña en cada ficha).
  KB_CONTENT_EDITOR: '42a93560-1cf1-4b30-8435-deb8c58862a8',
  TICKET_TEXT_EDITOR: '13495e1b-bd58-4ab0-822c-b5b57b5e2610',
  FOLLOWUP_BODY_EDITOR: 'd99cee5d-facb-46ce-99bf-b80357ab927d',
  TASK_RESOLUTION_EDITOR: '652cb556-858a-48f8-b3cd-cc48f4f36a5c',
  // Botón «Propuesta PDF» de los presupuestos.
  QUOTE_PROPOSAL: 'b4f49741-1c62-4fc0-aee9-2fe50b335c05',
  // Cronómetro de la tarea e informe de horas.
  TASK_TIME: 'e49578a2-973c-4de7-80f1-62666a47e3ef',
  TIME_REPORT: 'd0031670-bbef-487f-a142-54ad61dbcd5a',
  // Panel global «Cronómetro» (botón fijo arriba a la derecha).
  RUNNING_TIMERS: 'ff2de57e-8810-4bd0-8904-9f0eeebaf0a9',
} as const;

// Página «Informe de horas» (página suelta del menú lateral).
export const PAGE = {
  TIME_REPORT: '7cba36bf-ffe0-4989-9fe6-90e44ce4d77c',
  TIME_REPORT_TAB: '8b5dcf3f-a1b1-4baa-8f1b-c5c3709c1342',
} as const;

export const CMD = {
  QUOTE_PROPOSAL: 'e72c49b2-dfc9-40f5-9f74-243e6799c32a',
  RUNNING_TIMERS: '75cbd8f3-2c3a-4c15-8d4e-35d2403ea285',
} as const;

// Canales de mensajería nativos de Twenty que salen por SKAI (una conexión por canal).
export const SKAI_CONN = {
  WHATSAPP: '08fe55db-04e7-48a5-b398-92ff065f7cb9',
  EMAIL: 'd866cdf5-19be-450d-a335-88f62013476e',
} as const;

export const SKAI_MSGP = {
  WHATSAPP: '393dfec4-03f0-49db-9081-bee54562bf2c',
  EMAIL: '5d0ba18f-5555-4aa8-b5f1-7b1502afa9c6',
} as const;
