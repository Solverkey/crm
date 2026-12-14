import { defineApplication } from 'twenty-sdk/define';

import { VAR } from 'src/constants/ids';
import {
  APP_DESCRIPTION,
  APP_DISPLAY_NAME,
  APPLICATION_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineApplication({
  universalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
  displayName: APP_DISPLAY_NAME,
  description: APP_DESCRIPTION,
  applicationVariables: {
    SKAI_API_URL: {
      universalIdentifier: VAR.SKAI_API_URL,
      label: 'SKAI · URL de la API',
      description: 'Base de la API pública de SKAI. Vacío: https://app.holasoyskai.com/api/v1',
      value: 'https://app.holasoyskai.com/api/v1',
      isSecret: false,
    },
    SKAI_API_KEY: {
      universalIdentifier: VAR.SKAI_API_KEY,
      label: 'SKAI · Clave de API (skapi_…)',
      description:
        'Clave de la empresa en SKAI con los permisos campaigns:read y campaigns:launch, con acceso al agente indicado.',
      isSecret: true,
    },
    SKAI_AGENT_ID: {
      universalIdentifier: VAR.SKAI_AGENT_ID,
      label: 'SKAI · Agente que envía',
      description: 'Id del agente de SKAI dueño de las campañas a demanda.',
      value: '3c9c89a8-b4e9-4229-bddb-24ebb69f6835',
      isSecret: false,
    },
    SKAI_CAMPAIGN_WHATSAPP: {
      universalIdentifier: VAR.SKAI_CAMPAIGN_WHATSAPP,
      label: 'SKAI · Campaña a demanda de WhatsApp',
      description: 'Id de la campaña a demanda (canal WhatsApp). Usa {{nombre}} y {{mensaje}}.',
      isSecret: false,
    },
    SKAI_CAMPAIGN_EMAIL: {
      universalIdentifier: VAR.SKAI_CAMPAIGN_EMAIL,
      label: 'SKAI · Campaña a demanda de correo',
      description: 'Id de la campaña a demanda (canal correo). Usa {{asunto}} y {{mensaje}}.',
      isSecret: false,
    },
    SKAI_CAMPAIGN_VOICE: {
      universalIdentifier: VAR.SKAI_CAMPAIGN_VOICE,
      label: 'SKAI · Campaña a demanda de llamada',
      description: 'Id de la campaña a demanda (canal voz). El agente transmite {{mensaje}}.',
      isSecret: false,
    },
    SKAI_DEFAULT_CHANNEL: {
      universalIdentifier: VAR.SKAI_DEFAULT_CHANNEL,
      label: 'SKAI · Canal de los avisos de tickets',
      description: 'WHATSAPP, EMAIL o VOICE. Los tickets que entraron por correo se avisan por correo.',
      value: 'WHATSAPP',
      isSecret: false,
    },
    SKAI_AUTO_NOTIFY: {
      universalIdentifier: VAR.SKAI_AUTO_NOTIFY,
      label: 'SKAI · Avisos automáticos de tickets',
      description:
        'true: avisa al solicitante al abrir, responder y resolver sus tickets. false (por defecto): no sale nada automático.',
      value: 'false',
      isSecret: false,
    },
    DEFAULT_CALLING_CODE: {
      universalIdentifier: VAR.DEFAULT_COUNTRY_CODE,
      label: 'Prefijo telefónico por defecto',
      description: 'Para teléfonos guardados sin prefijo internacional.',
      value: '+34',
      isSecret: false,
    },
  },
});
