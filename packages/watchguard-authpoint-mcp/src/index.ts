import { loadConfig } from './config.js';
import { log } from './log.js';
import { createServer } from './server.js';

const config = loadConfig();

if (config.guard.allowedLogins.length === 0) {
  log('warn', 'allowlist_empty', {
    message:
      'AUTHPOINT_ALLOWED_LOGINS está vacío: cualquier usuario de AuthPoint se podrá verificar desde SKAI.',
  });
}

const server = createServer(config);

if (config.mcp.transport === 'stdio') {
  await server.start({ transportType: 'stdio' });
} else {
  await server.start({
    transportType: 'httpStream',
    httpStream: {
      port: config.mcp.port,
      host: config.mcp.host,
      endpoint: '/mcp',
    },
  });
  log('info', 'server_started', {
    url: `http://${config.mcp.host}:${config.mcp.port}/mcp`,
    allowedLogins: config.guard.allowedLogins.length,
    phoneMappings: config.guard.callerPhoneLogins.size,
  });
}

const shutdown = async (): Promise<void> => {
  await server.stop().catch(() => undefined);
  process.exit(0);
};

process.on('SIGINT', () => void shutdown());
process.on('SIGTERM', () => void shutdown());
