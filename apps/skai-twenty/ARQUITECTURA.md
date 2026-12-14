# SKAI para Twenty — diagnóstico y arquitectura

Estado: **borrador de diseño** (14/12/2026). Esqueleto de la app generado con `twenty app init`, SDK fijado a **2.71.0** (la versión que corre en Railway).

## 1. Diagnóstico de lo que hay hoy

| Pieza | Estado | Consecuencia |
|---|---|---|
| Repo `solverkey/crm` (`packages/*`) | Copia de Twenty de **junio 2025 (~v0.55)**, sin commits propios | **No se despliega.** Railway ejecuta la imagen oficial `twentycrm/twenty:v2.71.0`. Tocar `packages/` no cambia nada en producción. |
| Railway · proyecto *Twenty CRM* | `Twenty` + `Twenty Worker` (v2.71.0), Postgres 18, Redis, bucket S3, servicio `presupuesto-pdf` | Correcto. Todo lo personalizado vive en la **base de datos del workspace**, no en código. |
| Workspace (UI) | Cuentas, Contactos, Activos, Proyectos, Cola de trabajo, Sedes, Órdenes de venta, Hitos de facturación, Aprobaciones, Soporte, Campañas SKAI, pestaña "SKAI" en la ficha de cuenta | Lo creado desde la UI pertenece a la **"workspace Custom application"**. No está versionado ni revisado. |
| Pestaña SKAI de la cuenta | "Preparar acción SKAI" → "Crear borrador" (*"No se inicia ninguna campaña"*) | Solo guarda un registro: **no lanza nada en SKAI**. |
| Herencia de relaciones | Al crear un Activo desde una Cuenta hay que volver a elegir la cuenta | Falta lógica de herencia y widgets de relación bien configurados (ver §4). |
| SKAI · agente **Soporte IT** (Solverkey) | Sin prompt, sin base de conocimiento, sin spoke MCP; modelo `google/gemma-4-31b-it` | El agente hoy no puede hacer nada de soporte. |
| SKAI · API pública v1 | Existe `POST /v1/agents/{agent}/campaigns/{id}/launches` (campañas **a demanda**) | Es la vía correcta para que Twenty mande WhatsApp, correo o llamada. Está apagada por defecto por empresa. |

## 2. Decisión

1. **Nada de fork.** Twenty se queda en la imagen oficial. Todo lo nuestro va como **apps de Twenty** (SDK `twenty-sdk`) en `apps/`, versionadas en este repo y aplicadas con `twenty app apply`.
2. **Versionar lo ya montado:** `twenty app pull` descarga la *Custom application* del workspace como código. Va a `apps/workspace-custom/` para revisarla a fondo y, desde ahí, migrar a la app SKAI lo que le corresponda.
3. **`apps/skai-twenty`** es una app reinstalable (sirve para otros clientes con Twenty). Incluye:
   - Helpdesk tipo GLPI.
   - Comunicaciones SKAI.
   - Endpoint MCP para el agente de soporte.
   - Lógica de herencia.

## 3. Modelo de datos (app `skai-twenty`)

| Objeto | Clave | Campos principales | Relaciones |
|---|---|---|---|
| **Ticket** | `ticket` | `numero` (único, legible por teléfono), `estado` (Nuevo, Asignado, En curso, Pendiente usuario, Pendiente tercero, Resuelto, Cerrado, Cancelado), `tipo` (Incidencia, Solicitud, Consulta), `urgencia`, `impacto`, `prioridad` (matriz urgencia × impacto, como GLPI), `canal`, `equipo`, `descripcion`, `solucion`, fechas SLA (límite respuesta/resolución, primera respuesta, resuelto, cerrado), `slaIncumplido`, `satisfaccion` (RATING), `skaiConversacionId` | Cuenta, Solicitante (Persona), Técnico (Miembro), Activo, Categoría, Seguimientos, Comunicados, Artículos KB |
| **Seguimiento** | `ticketSeguimiento` | `contenido`, `tipo` (Comentario usuario, Respuesta técnico, Nota interna, Cambio de estado, Notificación), `esPrivado`, `canal`, `autor` | Ticket |
| **Artículo KB** | `articuloKb` | `contenido`, `sintomas`, `palabrasClave`, `estado` (Borrador, Publicado, Obsoleto), `publico` (visible para el agente de SKAI) | Categoría, Ticket origen |
| **Categoría** | `ticketCategoria` | `descripcion`, `equipoPorDefecto`, `activa` | Tickets, Artículos |
| **Comunicado SKAI** | `skaiComunicado` | `canal` (WhatsApp, Correo, Llamada), `mensaje`, `destino`, `estado` (Borrador, Enviando, Enviado, Entregado, Error), `skaiLaunchId`, `resultado`, `motivoError` | Cuenta, Persona, Ticket |

Activos: si el objeto **Activos** que ya existe sirve, la app solo añade la relación Ticket → Activo con `defineField`. Si no, se migra. Se decide tras el `pull`.

## 4. Herencia (lo que pediste: "todo se debería heredar")

Dos capas:

1. **UI:** en las fichas (`definePageLayoutTab`), los widgets de relación crean el registro hijo ya vinculado al padre. Por ejemplo, "+ Activo" desde una Cuenta. Hay que revisarlo tras el `pull`: el problema suele ser que el widget no es la relación directa, o que se crea desde un botón genérico.
2. **Servidor (logic functions con trigger de base de datos):** rellenan lo que falta al crear o actualizar, sin pisar lo que el usuario puso:

   | Al crear o actualizar… | Si tiene… | Se rellena… |
   |---|---|---|
   | Ticket | solicitante | `cuenta` = empresa del solicitante; `prioridad` según la matriz; fechas SLA según la prioridad |
   | Ticket | activo | `cuenta` = cuenta del activo; `solicitante` = usuario del activo |
   | Ticket | categoría | `equipo` = equipo por defecto de la categoría |
   | Activo | usuario o sede | `cuenta` = cuenta del usuario o de la sede |
   | Comunicado | persona o ticket | `cuenta`, `destino` (móvil o email según canal) |
   | Seguimiento | — | `fechaPrimeraRespuesta` del ticket (primera respuesta de técnico), estado *Pendiente usuario* → *En curso* cuando contesta el usuario |

## 5. Comunicaciones SKAI (WhatsApp, correo, llamada) desde Twenty

- En SKAI se crean **3 campañas a demanda** (una por canal) en el agente que envía, con variables `nombre`, `mensaje`, `ticket` y `estado`.
- **Variables de la app:**
  - `SKAI_API_KEY`: secreta; necesita `campaigns:read` y `campaigns:launch`.
  - `SKAI_AGENT_ID`.
  - `SKAI_CAMPAIGN_WHATSAPP`, `SKAI_CAMPAIGN_EMAIL` y `SKAI_CAMPAIGN_VOICE`.
- **Flujo:**
  1. Crear un *Comunicado SKAI* (desde la pestaña SKAI, el menú Cmd+K, un workflow o una tool de IA).
  2. Una logic function lanza `POST /v1/agents/{agent}/campaigns/{id}/launches` con `Idempotency-Key` = id del comunicado, y guarda `skaiLaunchId`.
  3. Un cron consulta `GET …/launches/{id}` y actualiza estado, entrega y resultado.
- **Avisos automáticos de ticket:** se envían al crear, al pasar a *Pendiente usuario* y al pasar a *Resuelto* (con la solución). Se pueden desactivar por canal y por cuenta.
- La pestaña SKAI actual ("Crear borrador") se sustituye por un componente que **sí envía**, con confirmación y estado visible.

## 6. MCP para el agente "Soporte IT" de SKAI

- **Endpoint:** logic function con ruta HTTP `POST /s/skai/mcp`, MCP *Streamable HTTP* en modo **stateless**. Usa `forwardedRequestHeaders` para recibir `authorization`, `x-caller-phone`, `x-contact-id` y `x-channel`.
  - Autenticación con *bearer* propio (`SKAI_MCP_TOKEN`, secreto), configurado en SKAI → agente → Config → Spoke.
- **Por qué no el MCP nativo de Twenty (`/mcp`):**
  - Expone unas 100 tools genéricas con acceso a todo lo que permita el rol. Un usuario por WhatsApp podría pedir datos de otro cliente.
  - Es demasiado para un modelo de 31B.
- **Tools acotadas.** La identidad sale de `X-Caller-Phone`, nunca del modelo:

  | Tool | Qué hace |
  |---|---|
  | `identificar_usuario` | Persona y cuenta por teléfono; si no aparece, por email |
  | `crear_ticket` | Crea el ticket y devuelve el número para dictarlo |
  | `estado_ticket` | Estado, técnico, último seguimiento público y solución si está resuelto |
  | `mis_tickets` | Tickets abiertos y recientes del usuario o de su cuenta |
  | `anadir_comentario` | Añade un seguimiento público |
  | `buscar_soluciones` | Busca en artículos KB publicados y tickets resueltos (sin datos de otros clientes) |
  | `valorar_ticket` | Satisfacción y cierre |

  - Cada tool lleva `_meta["es.solverkey.skai/say"]` (aviso por voz).
  - El resultado lleva `_meta["es.solverkey.skai/contact"].external_id` = id de la Persona.
- **Riesgo a validar:** la latencia de arranque en frío de las logic functions en voz. Si molesta, el mismo código se despliega como servicio Node aparte en Railway.

## 7. Base de conocimiento

- **FAQs:** se activan en la base de conocimiento propia del agente en SKAI (PDF y web).
- **Repositorio completo de incidencias y soluciones:** está en Twenty (Artículos KB + tickets resueltos) y se consulta en vivo con `buscar_soluciones`.
- Al resolver un ticket, un botón "Convertir en artículo KB" crea el artículo en borrador.

## 8. Lo que falta para seguir

1. **Acceso de lectura a Twenty** (API key con rol admin) para `twenty app pull` y revisar a fondo lo montado.
2. Dónde está el código de la app que creó la pestaña SKAI ("Preparar acción SKAI"), si no es la Custom application.
3. API de SKAI activada para la empresa Solverkey y una clave con `campaigns:read` + `campaigns:launch`.
4. Qué agente de SKAI envía los comunicados (¿el mismo Soporte IT?) y las 3 campañas a demanda.
