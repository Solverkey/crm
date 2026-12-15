// Logs en JSON por stderr (stdout lo usa el transporte stdio de MCP).
// Nunca se registran códigos OTP, tokens ni credenciales.

export const log = (
  level: 'info' | 'warn' | 'error',
  event: string,
  data: Record<string, unknown> = {},
): void => {
  process.stderr.write(
    `${JSON.stringify({ time: new Date().toISOString(), level, event, ...data })}\n`,
  );
};
