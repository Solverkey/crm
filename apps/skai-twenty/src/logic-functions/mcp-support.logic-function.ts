import { defineLogicFunction } from 'twenty-sdk/define';
import { Response, type RoutePayload } from 'twenty-sdk/logic-function';

import { APP_DISPLAY_NAME } from 'src/constants/universal-identifiers';
import { FN } from 'src/constants/ids';
import { errorMessage } from 'src/lib/twenty';
import { resolveCaller, type SkaiHeaders } from 'src/mcp/identity';
import { TOOLS } from 'src/mcp/tools';

// Servidor MCP (Streamable HTTP, sin sesión, respuestas JSON) para el agente
// «Soporte IT» de SKAI. En SKAI se configura como «spoke» del agente:
//   URL:    https://<twenty>/s/skai/mcp
//   Bearer: una API key de Twenty (Settings → APIs). La ruta exige autenticación
//           de Twenty; la función actúa con el rol de la app, no con el de la key.
// Las herramientas solo devuelven datos de quien llama (identificado por el
// teléfono que manda SKAI en X-Caller-Phone) o de su empresa.

const SAY_META_KEY = 'es.solverkey.skai/say';
const CONTACT_META_KEY = 'es.solverkey.skai/contact';
const SUPPORTED_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];

type JsonRpcRequest = {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: Record<string, any>;
};

const result = (id: JsonRpcRequest['id'], value: unknown) => ({ jsonrpc: '2.0', id: id ?? null, result: value });
const failure = (id: JsonRpcRequest['id'], code: number, message: string) => ({
  jsonrpc: '2.0',
  id: id ?? null,
  error: { code, message },
});

const handleOne = async (request: JsonRpcRequest, headers: SkaiHeaders) => {
  const { id, method, params } = request;
  const isNotification = id === undefined || id === null;

  switch (method) {
    case 'initialize': {
      const requested = params?.protocolVersion;
      return result(id, {
        protocolVersion: SUPPORTED_VERSIONS.includes(requested) ? requested : SUPPORTED_VERSIONS[1],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: 'twenty-soporte', title: `${APP_DISPLAY_NAME} · Soporte`, version: '1.0.0' },
        instructions:
          'Herramientas de soporte técnico del CRM. Flujo: identificar_usuario (quién es, su empresa, lo que tiene contratado y avisos de servicio) → buscar_activos / ficha_activo (qué equipo o servicio falla y su historial) → buscar_soluciones / leer_articulo (FAQ, manuales, procedimientos, casos resueltos) → si no se resuelve, crear_ticket con el activo. Solo se ven los datos de quien llama y de su empresa.',
      });
    }
    case 'ping':
      return result(id, {});
    case 'tools/list':
      return result(id, {
        tools: TOOLS.map((tool) => ({
          name: tool.name,
          description: tool.description,
          inputSchema: tool.inputSchema,
          _meta: { [SAY_META_KEY]: tool.say },
        })),
      });
    case 'tools/call': {
      const tool = TOOLS.find((t) => t.name === params?.name);
      if (!tool) return failure(id, -32602, `Herramienta desconocida: ${params?.name}`);
      try {
        const caller = await resolveCaller(headers);
        const output = await tool.run(params?.arguments ?? {}, caller);
        const contactId = output.contactExternalId ?? caller.person?.id;
        return result(id, {
          content: [{ type: 'text', text: output.text }],
          ...(output.data ? { structuredContent: output.data } : {}),
          isError: output.isError ?? false,
          ...(contactId ? { _meta: { [CONTACT_META_KEY]: { external_id: contactId } } } : {}),
        });
      } catch (error) {
        return result(id, {
          content: [
            {
              type: 'text',
              text: 'El CRM no ha respondido bien. Pide disculpas y ofrece que un técnico le llame. Detalle técnico: ' +
                errorMessage(error).slice(0, 200),
            },
          ],
          isError: true,
        });
      }
    }
    default:
      if (isNotification || method?.startsWith('notifications/')) return undefined;
      return failure(id, -32601, `Método no soportado: ${method}`);
  }
};

const handler = async (event: RoutePayload) => {
  if (event.requestContext.http.method !== 'POST') {
    return new Response('Este servidor MCP solo acepta POST (Streamable HTTP sin sesión).', {
      status: 405,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    });
  }

  const headers = event.headers as SkaiHeaders;
  const body = event.body as JsonRpcRequest | JsonRpcRequest[] | null;
  if (!body || typeof body !== 'object') {
    return new Response(failure(null, -32700, 'Cuerpo JSON-RPC no válido'), {
      status: 400,
      headers: { 'content-type': 'application/json' },
    });
  }

  if (Array.isArray(body)) {
    const responses = (await Promise.all(body.map((r) => handleOne(r, headers)))).filter(Boolean);
    if (responses.length === 0) return new Response('', { status: 202 });
    return new Response(responses, { status: 200, headers: { 'content-type': 'application/json' } });
  }

  const response = await handleOne(body, headers);
  if (!response) return new Response('', { status: 202 });
  return new Response(response, { status: 200, headers: { 'content-type': 'application/json' } });
};

export default defineLogicFunction({
  universalIdentifier: FN.MCP_ROUTE,
  name: 'mcp-support',
  description: 'Servidor MCP de soporte para el agente de SKAI (crear tickets, estado, soluciones).',
  timeoutSeconds: 30,
  handler,
  httpRouteTriggerSettings: {
    path: '/skai/mcp',
    httpMethod: 'POST',
    isAuthRequired: true,
    forwardedRequestHeaders: [
      'x-caller-phone',
      'x-channel',
      'x-contact-id',
      'x-location-phone',
      'mcp-protocol-version',
    ],
  },
});
