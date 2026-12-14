# SKAI para Twenty — arquitectura

Estado: **instalada en producción** (14/12/2026). App `skai-twenty`, SDK 2.71, aplicada con `twenty app apply --remote prod`.

Ver también:
- [REVISION.md](REVISION.md): revisión a fondo del CRM montado.
- [docs/DESPLIEGUE.md](docs/DESPLIEGUE.md): instalación y configuración.
- [docs/PROMPT-SOPORTE-IT.md](docs/PROMPT-SOPORTE-IT.md): prompt del agente de SKAI.

## 1. Principios

1. **Twenty sin fork.** Railway ejecuta la imagen oficial `twentycrm/twenty:v2.71.0`. Todo lo nuestro va como **apps de Twenty** en `apps/`, versionadas aquí.
   - El directorio `packages/` es una copia antigua de Twenty que no se despliega.
2. **`apps/workspace-custom/`** es la *Custom application* del workspace (lo creado desde la UI), descargada con `twenty app pull`. Sirve para revisar y versionar. **No se aplica desde aquí** sin revisar el diff, porque la UI sigue editándola.
3. **`apps/skai-twenty/`** es reinstalable en cualquier Twenty. Incluye:
   - helpdesk tipo GLPI;
   - comunicaciones por SKAI;
   - MCP de soporte;
   - herencia de relaciones.
4. **Nada sale hacia fuera sin configurarlo.** Sin `SKAI_API_KEY` y sin campañas, los envíos quedan en *Fallido* con el motivo. Los avisos automáticos están apagados (`SKAI_AUTO_NOTIFY=false`).

## 2. Modelo de datos

| Objeto | API | Campos clave | Relaciones |
|---|---|---|---|
| **Ticket** | `ticket` | ver detalle abajo | Cuenta, Solicitante (Persona), Activo, Técnico (miembro), Categoría, Artículo KB, Seguimientos, Comunicaciones SKAI |
| **Seguimiento** | `ticketFollowup` | `body`; `kind` (Respuesta pública, Nota interna, Mensaje del cliente, Solución, Sistema); `source` (Técnico, Cliente, SKAI, Sistema); `timeSpentMinutes`; `notifiedAt` | Ticket (se borra con él) |
| **Categoría** | `ticketCategory` | `description`; `responseHours` y `resolutionHours` (SLA propio, si se rellenan) | Tickets, Artículos |
| **Artículo KB** | `kbArticle` | `content`; `keywords`; `status` (Borrador, Publicado, Archivado); `visibility` (Público = lo ve SKAI, Interno); `useCount` | Categoría, Cuenta (si es exclusivo de un cliente), Tickets |
| **Comunicación SKAI** | `skaiMessage` | ver detalle abajo | Persona, Cuenta, Ticket |

Detalle de los campos clave:
- **Ticket**
  - Identificación: `reference` (TCK-000123) y `number`. Los genera el sistema y el usuario no puede editarlos.
  - Clasificación: `status` (8 estados), `ticketType` (Incidencia, Solicitud, Consulta), `urgency`, `impact` y `priority` (P1–P4, matriz urgencia × impacto), `channel`.
  - SLA: `slaResponseDueAt` y `slaResolutionDueAt`; `firstResponseAt`, `resolvedAt` y `closedAt`; `slaStatus` (En plazo, En riesgo, Incumplido, Cumplido).
  - Cierre: `resolution`, `satisfaction` (1–5) y `satisfactionComment`.
  - Otros: `notifyRequester` y `externalRef`.
- **Comunicación SKAI**
  - Mensaje: `channel` (WhatsApp, Correo, Llamada), `destination` y `body`.
  - Estado: `status` (Borrador, Enviar, Enviado, Entregado, Completado, Fallido, Cancelado).
  - Motivo: `purpose` (Manual, Ticket abierto, Respuesta, Resuelto).
  - Datos de SKAI: `campaignId`, `launchId`, `skaiStatus`, `deliveryStatus`, `outcome`, `errorMessage`, `dispatchedAt` y `variables` (JSON).

Campos inversos que la app añade a objetos existentes:
- Cuenta: Tickets, Artículos KB y Comunicaciones SKAI.
- Persona: Tickets y Comunicaciones SKAI.
- Activo: Tickets.
- Miembro del workspace: Tickets asignados.

**Matriz de prioridad** (como GLPI):

| Urgencia \ Impacto | Bajo | Medio | Alto |
|---|---|---|---|
| Baja | P4 | P4 | P3 |
| Media | P4 | P3 | P2 |
| Alta | P3 | P2 | P1 |
| Crítica | P2 | P1 | P1 |

**SLA por defecto** (horas de respuesta / resolución, naturales, desde la creación):

| Prioridad | Respuesta | Resolución |
|---|---|---|
| P1 | 1 | 4 |
| P2 | 4 | 8 |
| P3 | 8 | 24 |
| P4 | 24 | 72 |

Si la categoría tiene horas propias, mandan las de la categoría.

## 3. Lógica (logic functions)

| Función | Disparo | Qué hace |
|---|---|---|
| `ticket-automation` | Ticket creado o actualizado | Ver detalle abajo. Solo escribe lo que cambia, así que no entra en bucle. |
| `followup-automation` | Seguimiento creado | Ver detalle abajo. |
| `skai-send` | Comunicación pasa a **Enviar** | Valida configuración y campaña, saca el destino de la persona si falta (móvil E.164 o email) y lanza `POST /agents/{agent}/campaigns/{id}/launches` con `Idempotency-Key`. Pasa a *Enviado* con `launchId`, o a *Fallido* con el motivo. |
| `skai-sync` | Cron cada 5 min | Consulta los envíos de los últimos 7 días que siguen en curso y actualiza estado, entrega y resultado. |
| `sla-monitor` | Cron cada 10 min | Marca los tickets abiertos *En riesgo* (queda menos del 25 % del plazo) o *Incumplido*. |
| `mcp-support` | `POST /s/skai/mcp` | Servidor MCP para SKAI (§5). |
| `inherit-*` (15) | Alta o cambio en Pedido, Activo, Sede, Presupuesto, Proyecto, Cola de trabajo, Hito, Aprobación, Reunión, Llamada, DDI, Personal de la orden, Coste de proveedor, Ingreso de colaborador, Oportunidad | Herencia de relaciones (§4). |

Detalle de `ticket-automation`:
- Asigna `number` y `reference`.
- Calcula la prioridad al crear el ticket o al cambiar la urgencia o el impacto.
- Rellena la cuenta desde el solicitante o desde el activo.
- Calcula las fechas de SLA.
- Pasa *Nuevo* a *Asignado* al poner técnico.
- Pone las fechas de resolución y cierre, y el SLA *Cumplido* o *Incumplido*.
- Al reabrir el ticket, limpia esas fechas.
- Encola los avisos de ticket abierto y resuelto.

Detalle de `followup-automation`:
- **Respuesta pública**:
  - fija la primera respuesta;
  - pasa *Nuevo* o *Asignado* a *En curso*;
  - avisa al cliente.
- **Solución**: copia el texto a `resolution` y pasa el ticket a *Resuelto*.
- **Mensaje del cliente**: reabre el ticket si estaba *Esperando al cliente* o *Resuelto*.

Los avisos al cliente solo se crean si se cumplen las tres condiciones:
- `SKAI_AUTO_NOTIFY=true`;
- el ticket tiene `notifyRequester` activado;
- el ticket tiene solicitante.

El canal del aviso es correo si el ticket entró por correo y, si no, `SKAI_DEFAULT_CHANNEL`.

## 4. Herencia de relaciones

Al crear o editar un registro, se **rellenan solo los campos vacíos** a partir de los padres. Nunca se pisa lo que puso el usuario.

| Campo | Se toma de |
|---|---|
| Pedido de venta | Activo → pedido |
| Presupuesto | Pedido, Activo |
| Oportunidad | Pedido, Presupuesto |
| Contacto | Pedido, Presupuesto, Oportunidad (contacto principal) |
| Cuenta | Pedido, Presupuesto, Oportunidad, Activo, Sede, Contacto |

Ejemplo verificado en producción:
1. Se crea un pedido indicando solo el presupuesto. El pedido recibe la cuenta, la oportunidad y el contacto.
2. Se crea un activo indicando solo ese pedido. El activo recibe el presupuesto y la cuenta.

Límite: si en la UI se crea un registro **sin ningún padre**, el servidor no puede adivinar la cuenta. Desde la ficha de una cuenta, Twenty crea el hijo ya vinculado solo si el widget es la relación directa (ver REVISION.md §3).

## 5. MCP para el agente «Soporte IT»

- **Endpoint:** `POST https://<twenty>/s/skai/mcp`.
  - Funciona en modo stateless: JSON-RPC 2.0, versión MCP 2025-06-18.
  - Autenticación: `Authorization: Bearer <API key de Twenty>`, que valida el propio Twenty.
- **Identidad:** sale **solo** de la cabecera `X-Caller-Phone`, que pone el hub de SKAI. Se busca por los últimos 9 dígitos y, si hay varias fichas, se prefiere la que tiene cuenta.
  - Quien llama solo ve sus tickets y los de su empresa.
  - «No existe» y «no es tuyo» dan la misma respuesta.
- **Tools:**

  | Tool | Qué hace |
  |---|---|
  | `identificar_usuario` | Quién es y cuántos tickets abiertos tiene |
  | `buscar_soluciones` | Artículos KB publicados y públicos (generales o de su cuenta) + tickets resueltos de su empresa |
  | `crear_ticket` | Abre el ticket (crea el contacto si el número es nuevo y da su nombre) y devuelve la referencia |
  | `mis_tickets` | Suyos o de su empresa, abiertos o recientes |
  | `estado_ticket` | Estado, técnico, prioridad y solución |
  | `anadir_comentario` | Mensaje del cliente (reabre si estaba pendiente de él o resuelto) |
  | `valorar_ticket` | Satisfacción 1–5 y cierre si confirma la solución |

- **Metadatos SKAI:** cada tool lleva `_meta["es.solverkey.skai/say"]`, la frase que se dice por voz mientras espera. Cada resultado devuelve `_meta["es.solverkey.skai/contact"].external_id`, el id de la Persona en Twenty.

## 6. Base de conocimiento

| Contenido | Dónde vive | Cómo lo consulta SKAI |
|---|---|---|
| FAQs generales (PDF, web) | KB propia del agente en SKAI | Directamente |
| Artículos de soporte y soluciones de incidencias | Twenty: *Artículos KB* publicados y públicos | En vivo, con `buscar_soluciones` |
| Historial de incidencias de la empresa | Twenty: tickets resueltos | En vivo, con `buscar_soluciones` |

Los artículos marcados *Internos* o asociados a otra cuenta nunca salen por el MCP.
