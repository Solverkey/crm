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
| **Artículo KB** | `kbArticle` | `articleType` (Pregunta frecuente, Solución conocida, Manual, Procedimiento, Aviso de servicio); `content`; `keywords`; `sourceUrl` (documento original); `status` (Borrador, Publicado, Archivado); `visibility` (Público = lo ve SKAI, Interno); `useCount` | Categoría, Cuenta (si es exclusivo de un cliente), Producto del catálogo, Activo concreto, Tickets |
| **Comunicación SKAI** | `skaiMessage` | ver detalle abajo | Persona, Cuenta, Ticket |
| **Técnico de categoría** | `categoryTechnician` | tabla intermedia | Categoría ↔ miembro del workspace. En la categoría se ve como el campo «Técnicos» (varios a varios). |
| **Técnico de tarea** | `taskTechnician` | tabla intermedia | Tarea ↔ miembro. En la tarea se ve como «Técnicos». |
| **Tarea** (estándar, ampliada) | `task` | la app añade `ticket` (Ticket que resuelve), `technicians`, `resolution` (Solución), `completedBy`, `completedAt` | Las tareas sin ticket son tareas normales y no cambian. El ticket gana `resolvedBy` (Resuelto por) y `resolutionTasks`. |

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
- Activo: Tickets y Documentación.
- Producto del catálogo: Manuales y artículos.
- Miembro del workspace: Tickets asignados.

Fichas: la app añade una pestaña **Soporte** a las fichas de Cuenta (Tickets, Comunicaciones SKAI, Documentación de la cuenta), Contacto (Tickets, Comunicaciones SKAI) y Activo (Tickets, Documentación). Al añadir desde esas tablas, el registro nuevo ya sale vinculado.

Botón **SKAI** (comando fijado *Iniciar conversación con SKAI*) en las fichas de Contacto y Cuenta: abre el componente `skai-conversation` en el panel lateral. Crea una Comunicación SKAI en *Enviar* con el usuario conectado (canal, contacto, cuenta, mensaje y destino si se cambia) y espera a que `skai-send` la lance. La clave de SKAI nunca llega al navegador.

Editor grande de los textos largos: una pestaña en la ficha con el componente `LongTextEditor` (`src/components/long-text-editor.tsx`) a toda la altura, con *Guardar* (o Ctrl/⌘ + S) y *Descartar cambios*:

| Ficha | Pestaña | Campos |
|---|---|---|
| Artículo de conocimiento | Contenido | `content` |
| Ticket | Descripción y solución | `description`, `resolution` |
| Seguimiento | Contenido | `body` |
| Tarea | Solución | `resolution` |

Siguen siendo campos de texto: el MCP los lee igual. El formulario de alta sigue usando el campo normal; el editor grande está en la ficha, una vez creado el registro.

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

Si la categoría tiene horas propias, vale **la más exigente** de las dos (prioridad o categoría): un P1 nunca gana plazo por su categoría, y la categoría puede acortar el plazo de los tickets menos urgentes. Ejemplo: un P1 de Conectividad (2 h / 8 h) queda en 1 h / 4 h; un P4 de Conectividad, en 2 h / 8 h.

## 3. Lógica (logic functions)

| Función | Disparo | Qué hace |
|---|---|---|
| `ticket-automation` | Ticket creado o actualizado | Ver detalle abajo. Solo escribe lo que cambia, así que no entra en bucle. |
| `followup-automation` | Seguimiento creado | Ver detalle abajo. |
| `skai-send` | Comunicación pasa a **Enviar** | Valida configuración y campaña, saca el destino de la persona si falta (móvil E.164 o email) y lanza `POST /agents/{agent}/campaigns/{id}/launches` con `Idempotency-Key`. Si SKAI responde `launch_duplicate` (misma campaña al mismo número en ~2 min), espera los segundos que indica y reintenta una vez con otra clave. Pasa a *Enviado* con `launchId`, o a *Fallido* con el motivo. |
| `task-automation` | Tarea cambia de estado | *En curso*: quien la empieza se la queda (y el ticket, si no tenía técnico). *Hecha*: registra quién y cuándo; si es de un ticket abierto, pone *Resuelto por* y crea un seguimiento de *Solución* con el texto de la tarea, que resuelve el ticket y avisa al cliente. Una tarea de ticket marcada como hecha sin solución vuelve a *En curso*. |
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
- **Identidad:** sale **solo** de la cabecera `X-Caller-Phone`, que pone el hub de SKAI. Se busca por los últimos 9 dígitos.
  - Si las fichas de ese número son de **varias empresas**, ninguna tool da datos: devuelven `needsCompany` con la lista de empresas, y el agente vuelve a llamar con el argumento opcional `empresa` (id o nombre aproximado, que se compara por palabras). Todas las tools aceptan ese argumento.
  - Quien llama solo ve sus tickets y los de su empresa.
  - «No existe» y «no es tuyo» dan la misma respuesta.
- **Tools:**

  | Tool | Qué hace |
  |---|---|
  | `identificar_usuario` | Quién es, su empresa, tickets abiertos, servicios y equipos de la empresa (primero la línea desde la que llama) y avisos de servicio en curso que le afecten |
  | `buscar_activos` | Con la descripción del problema, qué servicio o equipo de su empresa es el afectado (ordenados por encaje) |
  | `ficha_activo` | Un activo: producto, tickets abiertos, cómo se resolvieron los últimos, documentación y avisos |
  | `buscar_soluciones` | FAQs, soluciones y manuales publicados y públicos (generales, de su cuenta, de su producto o de su activo) + tickets resueltos de su empresa; devuelve el fragmento relevante |
  | `leer_articulo` | Texto de un artículo o el apartado de un manual que interese («no da tono») |
  | `crear_ticket` | Abre el ticket enlazado al activo (`activo_id`, validado contra su empresa); crea el contacto si el número es nuevo y da su nombre; pone la categoría (`categoria` o deducida); si el contacto tiene Usuario AuthPoint, exige una verificación aprobada en los últimos 30 minutos (`ticketIdentityCheck` en `src/mcp/verification.ts`) y anota en el ticket cómo se verificó; devuelve la referencia y, si sale aviso automático, avisa al agente de que la confirmación ya va de camino para que no la reenvíe |
  | `mis_tickets` | Suyos o de su empresa, abiertos o recientes |
  | `estado_ticket` | Estado, técnico, prioridad y solución |
  | `anadir_comentario` | Mensaje del cliente (reabre si estaba pendiente de él o resuelto) |
  | `valorar_ticket` | Satisfacción 1–5 y cierre si confirma la solución |

- **Privacidad de activos:** al agente solo le llegan nombre, alias, tipo, producto y sede. Nunca IP, MAC, SIM, notas, tarifas ni números completos (una línea se nombra como «acabada en 222»).
- **Flujo previsto:** `identificar_usuario` → `buscar_activos` / `ficha_activo` → `buscar_soluciones` / `leer_articulo` → si no se resuelve, `verificar_identidad_push` (o `verificar_identidad_otp`) si tiene AuthPoint → `crear_ticket` con el activo.
- **Metadatos SKAI:** cada tool lleva `_meta["es.solverkey.skai/say"]`, la frase que se dice por voz mientras espera. Cada resultado devuelve `_meta["es.solverkey.skai/contact"].external_id`, el id de la Persona en Twenty.

## 6. Base de conocimiento

| Contenido | Dónde vive | Cómo lo consulta SKAI |
|---|---|---|
| FAQs generales (PDF, web) | KB propia del agente en SKAI | Directamente |
| FAQs y soluciones conocidas | Twenty: *Artículos KB* de tipo FAQ / Solución, publicados y públicos | En vivo, con `buscar_soluciones` |
| Manuales y procedimientos (por producto o por activo) | Twenty: vista *Manuales y procedimientos*; el texto en `content` y el PDF original en `sourceUrl` | `buscar_soluciones` da el fragmento; `leer_articulo` el apartado |
| Avisos de servicio (cortes, mantenimientos) | Twenty: vista *Avisos de servicio activos* (tipo Aviso, publicado) | Salen solos en `identificar_usuario` y `ficha_activo` a los clientes afectados |
| Historial de incidencias de la empresa | Twenty: tickets resueltos | En vivo, con `buscar_soluciones` |

Los artículos marcados *Internos* o asociados a otra cuenta nunca salen por el MCP.

## 7. Tareas de soporte

- Cada ticket abierto tiene una tarea de resolución, que crea `ticket-automation`:
  - al crear el ticket;
  - al reabrirlo (título «Reabierto · …»);
  - al ponerle categoría si no tenía tarea.
- La tarea se ofrece a los técnicos de la categoría y, si el ticket ya tiene técnico, también a él. Si solo hay un técnico, queda asignada a él; si hay varios, la primera persona que la pone *En curso* se la queda.
- La tarea vence cuando vence el SLA de resolución. Se vincula (en *Relaciones*) al ticket, a su cuenta y a su contacto solicitante, así que aparece en la pestaña *Tareas* de los tres. Si el ticket cambia de cuenta o de solicitante, el vínculo se corrige en el sitio: el rol de la app no puede borrar vínculos de tareas, pero sí editarlos.
- Si el ticket se resuelve o se cierra por otra vía, sus tareas pendientes se cierran con la nota «Resuelto desde el ticket».
- Si el ticket no encaja en ninguna categoría, la tarea se ofrece a todos los técnicos.
- Si cambia la categoría, se añaden a la tarea los técnicos que falten y, si estaba sin asignar y hay un único técnico, se le asigna. Si se asigna el ticket a mano, la tarea sin asignar pasa a esa persona.
- Si el SLA de resolución cambia (categoría o prioridad), la tarea pendiente vence con él.
- Los tickets que abre SKAI (`crear_ticket`) llevan categoría: la que diga el agente o la que se deduce del activo y de la descripción (`src/lib/ticket-category.ts`). Sin categoría, la tarea no tendría técnicos.
- La regla de validación «Tarea de ticket con solución» solo actúa en los espacios con validaciones activadas (plan Organization). Mientras tanto lo controla `task-automation`.
