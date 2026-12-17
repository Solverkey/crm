import { selectOptions } from 'src/utils/select-options';

// Opciones del campo «Canal de avisos» de contactos y empresas.
export const NOTIFY_CHANNEL_OPTIONS = selectOptions([
  ['AUTO', 'Automático', 'gray'],
  ['WHATSAPP', 'WhatsApp', 'grass'],
  ['EMAIL', 'Correo', 'blue'],
  ['BOTH', 'WhatsApp y correo', 'turquoise'],
]);
