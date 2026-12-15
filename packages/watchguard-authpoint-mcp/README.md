# watchguard-authpoint-mcp

Servidor MCP (spoke de SKAI) para que el asistente **verifique la identidad de
ciertos usuarios con el segundo factor de WatchGuard AuthPoint**: una
notificación push a la app AuthPoint del móvil, o el código OTP de 6 dígitos.

Usa la [Authentication API de AuthPoint](https://www.watchguard.com/help/docs/API/Content/en-US/multi-factor_authentication/authentication/v1/authentication.html).
Funciona sobre Streamable HTTP (`/mcp`) con un token Bearer estático, que es lo que espera SKAI.

## Tools

| Tool | Qué hace | Aviso de voz (`es.solverkey.skai/say`) |
|---|---|---|
| `authpoint_consultar_usuario` | Dice si el usuario existe, si puede autenticarse y con qué métodos. No envía nada. | — |
| `authpoint_verificar_push` | Envía un push a la app AuthPoint y espera (hasta 45 s) a que lo apruebe o lo rechace. Si sigue pendiente, devuelve `transaccion_id`. | "Te envío ahora una notificación a la app AuthPoint del móvil…" |
| `authpoint_estado_push` | Vuelve a consultar un push pendiente sin enviar otro. | "Voy a comprobar si has aprobado la notificación." |
| `authpoint_verificar_otp` | Valida el código de 6 dígitos que dicta la persona. | — |

Todas devuelven JSON. **Una persona solo está verificada si la respuesta trae `"verificado": true`.**
Los demás estados son `PENDING`, `DENIED`, `EXPIRED`, `FAILED`, `USER_NOT_FOUND`,
`NOT_ALLOWED`, `LOGIN_NOT_ALLOWED`, `PHONE_MISMATCH`, `RATE_LIMITED`,
`TRANSACTION_UNKNOWN`, `INVALID_FORMAT` y `AUTHPOINT_ERROR`.
Cada uno trae un `mensaje` en castellano que el asistente puede explicar.

## Salvaguardas

- **Lista de usuarios permitidos** (`AUTHPOINT_ALLOWED_LOGINS`): logins o emails
  exactos, o dominios (`@empresa.es`). Solo esos usuarios se pueden verificar desde SKAI.
- **Teléfono → usuario** (`AUTHPOINT_CALLER_PHONE_LOGINS`): SKAI manda el teléfono
  de quien llama en `X-Caller-Phone`. Si ese teléfono está en la lista, el usuario
  sale de ahí y la persona no tiene que decirlo. Con `AUTHPOINT_REQUIRE_PHONE_MATCH=true`,
  solo se verifica al usuario asociado al teléfono que llama.
- **Límite de intentos por usuario**: por defecto 3 pushes y 5 OTP cada 10 minutos.
  Así nadie puede bombardear a alguien a notificaciones ("MFA fatigue") ni probar códigos a ciegas.
- **Transacciones propias**: `authpoint_estado_push` solo acepta pushes que haya lanzado este servidor.
- **Sin contraseñas**: si la política del recurso exige contraseña, la tool lo dice
  y no la pide. El recurso de AuthPoint debe pedir solo el segundo factor.
- Los logs (JSON por stderr) no incluyen códigos OTP, tokens ni credenciales.

## Preparar AuthPoint

1. En WatchGuard Cloud → **Administración → Managed Access** (Acceso a API):
   API habilitada. Anota el **Access ID de lectura-escritura**, su contraseña, la clave de API
   y el ID de cuenta. El Access ID de solo lectura **no** sirve: AuthPoint responde
   `201.115.013` a cualquier petición de autenticación.
2. En AuthPoint → **Recursos**: un recurso de tipo *RESTful API Client*. Su ID va en `AUTHPOINT_RESOURCE_ID`.
3. En AuthPoint → **Políticas de autenticación**: una política para ese recurso,
   asignada a los grupos de los usuarios que se quieran verificar, con **Push** y/o **OTP**
   y **sin contraseña**.

## Ejecutar

```bash
cp .env.example .env   # y rellénalo
npm ci
npm run build
npm start              # http://0.0.0.0:8080/mcp , salud en /health
```

Tests: `npm test`. Desarrollo: `npm run dev`.

### Desplegar en Railway

Crea un servicio desde este repositorio con *Root Directory* = `packages/watchguard-authpoint-mcp`.
Usa el `Dockerfile`, o el build de Node: `npm ci && npm run build`, y luego `npm start`.
Pon las variables de `.env.example` como variables del servicio y genera un dominio público.

## Conectarlo en SKAI

*Agentes* → el agente → *Config* → sección **Spoke**:

| Campo | Valor |
|---|---|
| URL MCP | `https://<tu-dominio>/mcp` |
| Token estático | el valor de `MCP_AUTH_TOKEN` |

Pulsa **Verificar**: debe listar las 4 tools.

Ejemplo de instrucción para el prompt del agente:

> Antes de dar información o hacer gestiones sensibles, verifica la identidad de la persona con
> `authpoint_verificar_push`. Si no puede aprobar el push, pídele el código de 6 dígitos de su app
> AuthPoint y usa `authpoint_verificar_otp`. Solo da la identidad por verificada si la tool
> devuelve `"verificado": true`. Si el push queda pendiente, usa `authpoint_estado_push` con el
> `transaccion_id`; no envíes otro push.
