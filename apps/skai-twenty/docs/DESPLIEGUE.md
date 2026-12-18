# Despliegue y configuración de SKAI para Twenty

## 1. Requisitos en Railway (servicios *Twenty* y *Twenty Worker*)

| Variable | Valor | Por qué |
|---|---|---|
| `LOGIC_FUNCTION_TYPE` | `LOCAL` | Sin ella **no se ejecuta ninguna** logic function. Ni automatizaciones, ni MCP, ni envíos. |

Antes de cada `apply` en producción, crea una copia de Postgres. Conviene además tener copias programadas.

## 2. Instalar o actualizar la app

```bash
cd apps/skai-twenty
yarn install
```

```bash
npx twenty remote add prod https://twenty-production-c1f0d3b9.up.railway.app
```

`twenty remote add` pide una API key de Twenty con rol de administrador.

```bash
npx twenty app build
```

```bash
npx twenty app plan --remote prod
```

```bash
npx twenty app apply --remote prod
```

`plan` muestra el diff (objetos, campos, funciones). La primera vez, `apply` necesita `--create`.

## 3. Variables de la app

Se editan en Twenty → *Ajustes → Aplicaciones → SKAI para Twenty → Variables*.

| Variable | Qué poner |
|---|---|
| `SKAI_API_KEY` (secreta) | Clave `skapi_…` de la empresa en SKAI, con `campaigns:read` **y** `campaigns:launch` |
| `SKAI_AGENT_ID` | Agente dueño de las campañas. Por defecto, Soporte IT. |
| `SKAI_CAMPAIGN_WHATSAPP` | Id de la campaña a demanda de WhatsApp |
| `SKAI_CAMPAIGN_EMAIL` | Id de la campaña a demanda de correo |
| `SKAI_CAMPAIGN_VOICE` | Id de la campaña a demanda de llamada |
| `SKAI_DEFAULT_CHANNEL` | `WHATSAPP` o `EMAIL`: el canal preferido de los avisos en *Automático* (ver *Canal de avisos* en la sección 4) |
| `SKAI_AUTO_NOTIFY` | `true` para avisar al cliente al abrir, responder y resolver. Empieza en `false`. |
| `DEFAULT_CALLING_CODE` | `+34` |
| `SKAI_API_URL` | No tocar: `https://app.holasoyskai.com/api/v1` |

## 4. Campañas a demanda en SKAI

Se crea **una por canal**, en el agente de `SKAI_AGENT_ID`, en una ubicación **activa** con ese canal (número de WhatsApp, dominio de correo, línea de salida).

Variables que manda Twenty en cada envío:

| Variable | Contenido |
|---|---|
| `nombre`, `apellidos` | Del contacto |
| `empresa` | Cuenta |
| `mensaje` | Texto de la comunicación |
| `asunto` | Asunto (correo) |
| `referencia`, `ticket` | Referencia y título del ticket, si lo hay |

- **WhatsApp:** plantilla aprobada por Meta con `{{nombre}}` y `{{mensaje}}`. Fuera de la ventana de 24 h solo se pueden mandar plantillas.
- **Correo:** asunto `{{asunto}}` y cuerpo con `{{mensaje}}`.
- **Llamada:** instrucciones del tipo *«Llamas de parte de Solverkey a {{nombre}} para comunicarle: {{mensaje}}. Si tiene dudas sobre el ticket {{referencia}}, resuélvelas»*.

Cada campaña necesita una **base de consentimiento**. Para soporte, Solverkey ha fijado *cliente existente* (`existing_customer`). Después se activa y se copia su id a la variable de Twenty.

### Estado en producción (14/12/2026)

Ubicación **Circular Universe** (`0ef54cb9-…`): activa, con WhatsApp y salientes habilitados y remitente de correo «Soporte Solverkey» `soporte@`.

| Canal | Campaña | Estado | Qué falta (solo desde el panel de SKAI) |
|---|---|---|---|
| WhatsApp | `2953130d-5164-47c1-9f02-5fa195cd8b28` — plantilla `skai_campaign_message_with_name` (`nombre`, `mensaje`) | Publicada y activa | Nada. Sale por el número de pruebas **+34 941 71 02 28**; cuando haya número definitivo, se cambia en la ubicación. Probada de punta a punta desde Twenty el 14/12/2026. |
| Correo | `2177173e-95eb-4b14-a995-7f93df2df9f2` — asunto `{{asunto}}`, cuerpo `{{mensaje}}` | Borrador | El dominio compartido `holasoyskai.com` no vale para campañas: dar de alta y verificar un dominio propio de Solverkey, cambiarlo en la ubicación y en la campaña, y publicar. |
| Llamada | `ddd535ff-9599-48c6-b2a2-6ebef06d2a05` | Publicada y activa | Asignar a la ubicación un número con troncal de salida (pestaña *Voz*). |

Los tres ids ya están en las variables `SKAI_CAMPAIGN_*` de Twenty.

**Avisos automáticos de tickets: encendidos desde el 14/12/2026** (`SKAI_AUTO_NOTIFY=true`, `SKAI_DEFAULT_CHANNEL=WHATSAPP`). El solicitante recibe un aviso (WhatsApp o correo, ver abajo) al abrir el ticket, con cada *Respuesta pública* y al resolverlo.
- Para no avisar en un ticket concreto, desmarca *Avisar al solicitante por SKAI* en la ficha.
- Para apagarlo todo: `SKAI_AUTO_NOTIFY=false`.

#### Canal de avisos: WhatsApp, correo o los dos (17/12/2026)

Contactos y empresas tienen el campo **Canal de avisos**: *Automático* (por defecto), *WhatsApp*, *Correo* o *WhatsApp y correo*. Así se elige el canal de cada aviso:

1. Manda el **contacto**. Si está en *Automático*, manda su **empresa**. Por ejemplo, una empresa con fijos sin WhatsApp se pone en *Correo*.
2. En **Automático**:
   - si el ticket entró por correo, el aviso va por correo;
   - si no, va por WhatsApp **al móvil del contacto**, buscado entre todos sus teléfonos (en lo importado de Zoho el principal suele ser el fijo y el móvil va como adicional);
   - si no tiene móvil, va por correo.
   - En España, móvil es lo que empieza por 6 o 7. Un fijo (8 o 9) nunca recibe WhatsApp.
3. Si el canal elegido no tiene destino, se usa el otro para que el aviso llegue. Por ejemplo: *WhatsApp* sin móvil va por correo.
4. *WhatsApp y correo* crea dos comunicaciones, una por canal.
5. Sin móvil ni correo, queda una comunicación en *Error* que lo explica. Añade el dato y pon la comunicación en *Enviar* para reenviarla.

Con los datos del 17/12/2026, en *Automático*:
- 541 contactos irían por WhatsApp (25 de ellos solo tienen el móvil como teléfono adicional);
- 418 irían por correo (139 tienen solo fijo);
- 111 no tienen ni móvil ni correo.

El agente de voz dice al cliente por dónde le llega la confirmación del ticket (*«por WhatsApp»*, *«por correo»* o los dos).

**Pendiente para que salgan los correos:** la campaña de correo sigue en borrador, porque SKAI no deja publicar una campaña con el dominio compartido `holasoyskai.com` (error `platform_domain`). Hay que dar de alta un dominio propio en SKAI y verificarlo con sus registros DNS (p. ej. `solverkey.es`, en *Empresa → Cuentas*). Después se elige en la campaña y se publica y activa. Hasta entonces, los avisos por correo quedan en *Error* en *Comunicaciones SKAI*, con el motivo.

## 5. Enviar desde Twenty

**Desde la ficha de un contacto o de una cuenta (lo habitual):** botón **SKAI** arriba a la derecha, junto a los de correo (o `Cmd+K` → *Iniciar conversación con SKAI*). Se abre un panel lateral:
- en una cuenta, eliges a cuál de sus contactos escribir;
- eliges canal: **WhatsApp**, **Llamada** o **Correo**;
- el teléfono o correo sale de la ficha del contacto y puedes cambiarlo solo para ese envío;
- escribes el mensaje (en llamada, qué debe transmitir el agente) y pulsas *Enviar WhatsApp / Llamar / Enviar correo con SKAI*.

El panel crea la *Comunicación SKAI* en *Enviar*, espera a que SKAI la acepte y muestra el resultado (o el motivo del error). Debajo salen las últimas comunicaciones de ese contacto o cuenta. A partir de ahí la conversación la lleva el agente de SKAI. Recarga la página (F5) la primera vez para que aparezca el botón.

**A mano, desde la lista:**

1. En *Comunicaciones SKAI* (menú *Soporte SKAI*; la vista *Envíos con error o pendientes* muestra lo que falta), o desde la ficha de un contacto o ticket, crea un registro con canal, contacto y mensaje. El destino se saca del contacto si no se pone.
2. Cambia el estado a **Enviar**. En segundos pasa a *Enviado* (o a *Fallido* con el motivo).
3. Cada 5 minutos se actualiza la entrega y el resultado (*Entregado* o *Completado*).

Un mismo mensaje no se envía dos veces aunque se vuelva a poner en *Enviar*: SKAI recibe la misma `Idempotency-Key`. Para reenviar, duplica el registro. Un mensaje *Fallido* sí se puede volver a poner en *Enviar*.

SKAI no lanza la misma campaña al mismo número dos veces en unos 2 minutos (`launch_duplicate`) y dice cuántos segundos esperar. Pasa, por ejemplo, si el técnico responde justo después de abrirse el ticket. El envío espera esos segundos y reintenta una vez él solo (como mucho unos 2 minutos), así que el aviso puede tardar un poco en salir.

## 6. Conectar el MCP al agente Soporte IT

1. En Twenty → *Ajustes → APIs y webhooks*, crea una API key llamada **«SKAI Soporte IT»**, sin caducidad o con una larga.
   - El MCP lee y escribe con los permisos de la app, no con los de la key. La key solo autentica.
2. En SKAI → *Agentes → Soporte IT → Config → Spoke*:
   - **URL MCP:** `https://twenty-production-c1f0d3b9.up.railway.app/s/skai/mcp`
   - **Token estático:** la API key del paso 1.
   - Pulsa **Verificar**: debe listar 13 tools.
3. Prueba desde el chat de prueba de SKAI, simulando WhatsApp con el teléfono de un contacto que exista en Twenty.

Si se cambia de máquina o de dominio, solo cambia la URL.

Si un número está en contactos de **varias empresas**, el MCP no da datos de ninguna hasta saber cuál: responde con la lista de empresas, el agente pregunta y repite la llamada con el argumento `empresa` (vale el nombre aproximado, «la clínica», o el id). Con un solo contacto o una sola empresa no pregunta nada.

### Prueba manual con curl

```bash
curl -s -X POST https://twenty-production-c1f0d3b9.up.railway.app/s/skai/mcp \
  -H "Authorization: Bearer $TWENTY_API_KEY" \
  -H 'Content-Type: application/json' \
  -H 'X-Caller-Phone: +34600000000' -H 'X-Channel: whatsapp' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"identificar_usuario","arguments":{}}}'
```

## 6 bis. Verificación de identidad con WatchGuard AuthPoint

El MCP incluye tres tools para confirmar la identidad de quien llama con el segundo factor de AuthPoint:

| Tool | Qué hace |
|---|---|
| `verificar_identidad_push` | Envía una notificación a la app AuthPoint del móvil y espera unos 6 s a que la apruebe. |
| `estado_verificacion` | Si quedó pendiente, vuelve a mirar ese mismo push (unos 7 s más). No envía otro. |

Las esperas son cortas porque SKAI corta una tool de voz hacia los 10 s y le da al agente un error interno. Si sigue pendiente, el agente vuelve a mirar con `estado_verificacion`.
| `verificar_identidad_otp` | Valida el código de 6 dígitos que dicta la persona. |

Una persona solo está verificada si la tool devuelve `verified: true`.

**A quién se verifica.** Solo a quien llama, identificado por su teléfono (`X-Caller-Phone`). El usuario de AuthPoint sale del campo **Usuario AuthPoint** de su ficha de contacto, nunca de lo que diga en la conversación. Los contactos con ese campo vacío no se pueden verificar.

**Registro.** Cada intento queda en *Soporte SKAI → Verificaciones de identidad*: quién, cómo, por qué canal y el resultado. El registro también sirve para:

- limitar intentos: 3 pushes y 5 códigos por contacto cada 10 minutos;
- no repetir un push que sigue pendiente: hay que esperar 2 minutos para mandar otro.

**Variables de la app** (*Ajustes → Aplicaciones → SKAI para Twenty → Variables*):

| Variable | Qué poner |
|---|---|
| `WATCHGUARD_API_URL` | `https://api.deu.cloud.watchguard.com` (EMEA) |
| `WATCHGUARD_ACCOUNT_ID` | `WGC-…`, de WatchGuard Cloud → Administración → Managed Access |
| `WATCHGUARD_ACCESS_ID` | El Access ID de **lectura-escritura** (`…_rw_id`). El de solo lectura no sirve. |
| `WATCHGUARD_ACCESS_PASSWORD` (secreta) | Su contraseña |
| `WATCHGUARD_API_KEY` (secreta) | La clave de API |
| `AUTHPOINT_RESOURCE_ID` | El recurso *RESTful API Client* de AuthPoint |

Sin estas variables, las tools responden que la verificación no está configurada.

**En AuthPoint**, el recurso *RESTful API Client* tiene que estar en una política **solo con Push, sin Contraseña**: el asistente no pide contraseñas ni códigos. Esa política tiene que estar asignada a los grupos de los usuarios.

- Si la política tiene *Contraseña* marcada junto a Push, AuthPoint exige contraseña **y** push: el push no se envía y la tool responde que la política exige contraseña.
- Para no tocar otros recursos (VPN, portal…) que sí necesitan contraseña, lo más limpio es una política aparte solo para este recurso, y quitar el recurso de las demás políticas de esos grupos.
- En los logs de `mcp-support` (`twenty app logs --name mcp-support`) aparece `[authpoint] política no permite …` con los métodos que devuelve la política, sin datos sensibles.

**Antes de abrir un ticket.** Si el contacto tiene **Usuario AuthPoint**, `crear_ticket` exige una verificación aprobada en los últimos 30 minutos. Si no la hay, no abre el ticket y responde «TICKET NO ABIERTO» para que el agente verifique y lo vuelva a intentar. El ticket guarda en la descripción cómo se verificó: push o código, y cuándo.

Los contactos sin Usuario AuthPoint pueden abrir tickets igual, y también aquellos cuya política de AuthPoint no permite verificarles por ningún método. Quedan identificados por su teléfono y el ticket anota el motivo. Si AuthPoint no responde, el ticket no se abre.

**Prompt del agente.** La sección *Verificación de identidad* de `docs/PROMPT-SOPORTE-IT.md` explica al agente cómo verificar antes de abrir un ticket.

## 7. Base de conocimiento

- **Artículos KB** (menú *Soporte SKAI*, vista *Artículos publicados*): SKAI solo ve los que están en estado *Publicado* con visibilidad *Pública*.
  - Si el artículo tiene cuenta, solo lo ve esa cuenta.
  - Pon en *Palabras clave* los términos que diría un cliente («no hay tono», «no carga», «wifi lento»).
- **Tipo de artículo:** *Pregunta frecuente*, *Solución conocida*, *Manual*, *Procedimiento* o *Aviso de servicio*.
- **Manuales** (vista *Manuales y procedimientos*): pega el texto del manual en *Contenido*, con títulos por apartado («Desvío de llamadas», «Reinicio»…), y el PDF en *Documento original*. Asócialo a un **Producto** del catálogo (sirve para todos los clientes que lo tienen) o a un **Activo** concreto. El agente lee solo el apartado que necesita.
- **Avisos de servicio** (vista *Avisos de servicio activos*): tipo *Aviso de servicio*, publicado y público. Sin cuenta ni producto afecta a todos; con cuenta, producto o activo, solo a esos clientes. El agente lo dice al empezar y evita tickets repetidos. Archívalo cuando se resuelva.
- Un ticket resuelto con una buena *Resolución* también sirve como solución, pero solo para los contactos de esa empresa.
- Las FAQs generales (PDF, web) pueden ir además en la base de conocimiento propia del agente en SKAI.

Los campos de texto largo (*Contenido*, *Descripción*, *Resolución*, *Mensaje*, *Resumen*…) se muestran en la ficha con varias líneas (ajuste `displayedMaxRows` del campo); en las tablas siguen en una línea.

## 8. Operación diaria (técnicos)

| Vista | Para qué |
|---|---|
| **Tickets abiertos y recientes** | Los abiertos, más los resueltos o cerrados en los últimos 30 días (y los cancelados que se tocaron en ese plazo). Ordenados por vencimiento del SLA |
| **Tablero de tickets** | Kanban por estado, con el mismo filtro de 30 días |

Los tickets más antiguos se buscan en la vista **Todos los tickets** (la vista por defecto del objeto) o con la búsqueda.

En la ficha del ticket se añaden **Seguimientos**:

| Tipo | Efecto |
|---|---|
| *Respuesta pública* | La ve y se le avisa al cliente |
| *Nota interna* | No sale del equipo |
| *Solución* | Resuelve el ticket |

Prioridad, SLA, referencia y cuenta se calculan solos: no hace falta rellenarlos.

Las fichas de **Cuenta**, **Contacto** y **Activo** tienen una pestaña **Soporte** con sus tickets, comunicaciones SKAI y documentación. Lo que se crea desde ahí ya sale vinculado.

El módulo antiguo (objetos *Ticket/Caso*, *Mensajes*, *Preguntas frecuentes* y *Acciones SKAI* de la app Custom, las pestañas «Tickets» y «SKAI», el menú «Soporte», el enlace «Campañas SKAI» y la app «Borradores SKAI») se borró el 14/12/2026, después de una copia de la base de datos en Railway («Antes de borrar el soporte antiguo»).

**Bloques de tabla en las fichas.** Un bloque que enseña registros relacionados en modo tabla necesita su propia vista con el filtro «*campo* es el registro actual». Si apunta a la vista general del objeto («All …»), enseña todos los registros. El 14/12/2026 se corrigieron así:
- *Activos de la cuenta*;
- *Tratos* de la cuenta (antes «Oportunidades», solo nombres; ahora tabla con fase, importes, fecha de cierre, responsable y siguiente paso);
- *Presupuestos del trato*;
- *Líneas del presupuesto*;
- *Condiciones*;
- *Líneas de la orden*.

El 15/12/2026 estas tablas salieron de la columna estrecha de la izquierda (pestaña *Inicio*) a pestañas propias a todo el ancho:
- **Presupuesto → «Líneas»** (líneas y condiciones);
- **Orden de venta → «Líneas»**;
- **Trato → «Presupuestos»**;
- **Cuenta → «Comercial»** (tratos y actividad) y **«Activos»**;
- **Contacto → «Actividad»**.

Después se añadieron más tablas en pestañas propias:

| Ficha | Pestaña | Tablas |
|---|---|---|
| Ticket | **Comentarios y seguimiento** | Seguimientos y comunicaciones SKAI. Aquí quedan los comentarios que el cliente deja por teléfono o WhatsApp (`anadir_comentario`) |
| Categoría de soporte | **Técnicos y tickets** | Técnicos, tickets y artículos |
| Artículo | **Tickets** | Tickets resueltos con el artículo |
| Producto del catálogo | **Uso** | Activos generados, manuales, líneas de presupuesto y de orden |
| Grupo empresarial | **Miembros** | Cuentas, contactos y sedes |
| Orden de venta | **Ejecución** | Hitos de facturación, personal, proyectos y costes |
| Cuenta | **Comercial** | Además: órdenes de venta y llamadas |
| Contacto | **Actividad** | Además: llamadas y órdenes de venta |
| Contacto | **Soporte** | Además: verificaciones de identidad |
| Presupuesto | **Líneas** | Además: órdenes de venta |
| Trato | **Presupuestos** | Además: órdenes de venta |

**Cada tabla de una ficha necesita su propia vista** (tipo *tabla de widget*) con el filtro «*campo* es el registro actual». Sin vista, Twenty no pinta la tabla. Así estaban hasta el 15/12/2026 las tablas de las pestañas *Soporte* y *Actividad*.
- Las vistas de las tablas de la app SKAI están en `src/views/related/`.
- Las de Custom se crearon con las columnas de la vista principal de cada objeto. Se pueden ajustar desde la propia tabla.

**Abrir en el lateral.** Los registros «hijo» se abren en el panel lateral y no a pantalla completa: líneas de presupuesto y de orden, condiciones, seguimientos, técnicos, hitos de facturación, personal de la orden y costes de proveedor. Es el ajuste del objeto *Abrir registros en* = panel lateral. El resto sigue la preferencia de cada usuario.

En las líneas, las columnas van en orden de lectura: concepto, cantidad, precio, descuento, importe, frecuencia, producto y descripción. Se ocultó la columna «Cuenta» de *Presupuestos del trato* y de *Activos de la cuenta*, porque siempre es la propia ficha. Regla para bloques nuevos: si es una tabla, ponla en su propia pestaña y no en *Inicio*.

### Propuesta PDF del presupuesto

La ficha del presupuesto tiene el botón **«Propuesta PDF»** arriba a la derecha. El botón:
- crea el enlace si el presupuesto aún no lo tiene: rellena `pdfToken` y «Propuesta para el cliente», con el enlace al PDF como segundo enlace;
- reutiliza el enlace que ya exista, así que no rompe uno ya enviado;
- enseña la página de la propuesta y el PDF para abrirlos o copiarlos.

Las páginas las sirve el servicio `presupuesto-pdf` de Railway con los datos del momento. Quien tenga el enlace ve el presupuesto. Para dejar de compartir un enlace, vacía `pdfToken` desde la API y pulsa el botón otra vez para crear uno nuevo.

Además, «Presupuestos» se quitó de los campos de la cuenta (se ven dentro de cada trato) y los campos estándar «Opportunities» pasaron a llamarse «Tratos».

### Tareas automáticas por categoría

1. En cada **Categoría de soporte**, rellena **Técnicos** con los usuarios que la atienden. Puede haber varios por categoría. Los tickets que abre SKAI llevan la categoría deducida del activo y de lo que cuenta el cliente; si no encaja en ninguna, la tarea se ofrece a todos los técnicos.
2. Cada ticket nuevo crea una tarea «TCK-… · asunto» para esos técnicos, con vencimiento igual al SLA de resolución. Está en el menú *Soporte SKAI → Tareas de soporte pendientes*. En sus *Relaciones* lleva el ticket, la cuenta y el contacto solicitante, así que también sale en la pestaña *Tareas* de los tres. Si en el ticket cambias la cuenta o el solicitante, la tarea se actualiza sola.
3. El técnico que la coge la pone *En curso* (queda asignada a él), escribe en **Solución** cómo lo ha resuelto y la marca como **hecha**. Entonces:
   - el ticket pasa a *Resuelto*;
   - *Resuelto por* queda con quien la completó;
   - la solución se guarda en el ticket y se envía al cliente.
4. Sin solución no se cierra: la tarea vuelve a *En curso*.

Las tareas normales (sin ticket) se usan como siempre desde *Tareas*. Solo se les apunta quién y cuándo las completó.

## 9. Entorno de demostración

`scripts/demo.py` monta una demo completa sobre producción, marcada con el prefijo **[DEMO]**:

- 3 cuentas: *[DEMO] Clínica Dental Sonrisas*, *[DEMO] Asesoría Rioja Gestión* y *[DEMO] Restaurante El Puerto*.
- El teléfono de prueba indicado solo está en un contacto, el gerente de la *Clínica Dental Sonrisas*: ninguna otra cuenta tiene un contacto con ese número, así que el agente lo identifica directamente y ve los 6 activos de la clínica. El resto de contactos van sin teléfono y con correos `@example.com`, así que no se les puede avisar.
- 16 activos (centralita, fibra, router, WiFi, móvil, Microsoft 365, firewall, TPV…).
- 12 artículos (manuales, FAQs, procedimientos, una solución conocida, un aviso de servicio activo y un artículo interno). Todos están ligados a cuentas [DEMO], así que ningún cliente real los ve.
- 9 tickets en todos los estados, con seguimientos. Se crean sin aviso al cliente.
- Las 6 categorías de ticket (Telefonía, Conectividad…) se crean si faltan y se quedan, porque son configuración real.

```bash
cd apps/skai-twenty
python3 scripts/demo.py crear --telefono 600000000 --nombre Nombre --apellidos "Apellidos"
python3 scripts/demo.py borrar
```

`borrar` elimina todo lo que cuelga de las cuentas [DEMO], también los tickets, tareas y comunicaciones creados después durante las pruebas. Necesita la API de Twenty accesible (proxy o `TWENTY_API_KEY`).

Los registros de demostración llevan además la etiqueta **Demo** (campo *Etiquetas*). La tienen las cuentas [DEMO] y [PRUEBA], las cuentas de ejemplo de Twenty (Notion, Stripe, Figma, Airbnb, Anthropic), sus contactos, activos, oportunidades, tickets y artículos. Con el filtro *Etiquetas no contiene Demo* se ven solo los datos reales.

## 10. Importación desde Zoho CRM (16/12/2026)

Los scripts están en `tools/zoho-import/`. Lanzarlos otra vez es seguro: cada registro lleva su `zohoId` y la importación actualiza el que ya existe en vez de duplicarlo. Leen la exportación de Zoho de `ZOHO_EXPORT_DIR`, con una carpeta por módulo con las páginas JSON de `getRecords` y las consultas COQL de los subformularios. Escriben en Twenty por la API REST (`TWENTY_URL`, `TWENTY_API_KEY`).

| Zoho | Twenty | Registros |
|---|---|---|
| Cuentas | Empresas | 1875 |
| Contactos | Personas | 1037 |
| Tratos | Oportunidades | 2379 |
| Productos | Productos | 197 |
| Presupuestos + productos del presupuesto | Presupuestos + líneas | 674 + 957 |
| Órdenes de venta + productos + comisiones + técnicos | Pedidos + líneas + comisiones + personal del pedido | 334 + 515 + 67 + 281 |
| Activos | Activos | 5743 |
| Sedes | Sedes | 2133 |
| Hitos de facturación | Hitos de facturación | 202 |
| Tareas | Tareas, con sus vínculos | 555 |
| Reuniones | Reuniones | 1882 |
| Llamadas | Llamadas | 1468 |
| Posibles clientes, Personal, Grupos empresariales | ya importados antes; se completaron los 3 que faltaban | — |

- Los campos de Zoho que no tienen equivalente en Twenty se guardan como texto en **Datos de Zoho** (`zohoData`), en líneas «Etiqueta: valor». Ahí están el propietario, la dirección de envío, CNAE, el activo padre, etc. El agente de SKAI no lee este campo.
- **No se importaron** los campos *Usuario* y *Contraseña* de las cuentas, porque son credenciales.
- Los totales de presupuestos y pedidos son fórmulas de Twenty y se recalculan a partir de las líneas. Los importes de Zoho quedan en *Datos de Zoho* para cotejarlos. Coinciden en 672 de 674 presupuestos.
- Las líneas sin frecuencia de facturación se importan como «Ninguna» (pago puntual), igual que las trata Zoho.
- Teléfonos: se separan los que vienen varios en un mismo campo («941… -- 648…»). Los que no son válidos se guardan en *Datos de Zoho*.
- Las webs que se repiten en varias cuentas se ponen solo en una, porque el dominio es único en Twenty. En las demás quedan en *Datos de Zoho*.
- No se pudieron leer con el conector de Zoho las **Notas**, las **Aprobaciones**, los **adjuntos** ni los DDIs (subformulario de Activos). *Campañas* está vacío. *Activos_nombre* es solo un catálogo de nombres y se guarda como «Activo:» en *Datos de Zoho*.

**Propietarios.** El propietario de Zoho se asigna con `tools/zoho-import/assign_owners.py`. El script busca a cada propietario por su correo entre los miembros del workspace y solo rellena el campo si está vacío.

| Objeto | Campo |
|---|---|
| Cuentas | *Account Owner* |
| Tratos | *Owner* |
| Tareas | *Assignee* |
| Presupuestos, órdenes de venta, posibles clientes, reuniones y llamadas | *Propietario* (campo nuevo, 16/12/2026) |

La API no puede invitar usuarios. Cuando los comerciales entren en Twenty (*Ajustes → Miembros → Invitar*), hay que volver a lanzar el script para asignarles sus registros.

**Automatismos que hay que tener en cuenta al cargar datos en bloque:**

1. El workflow **«Create company when adding a new person»** se dispara con cada persona nueva o con cada cambio de correo. Busca o crea una empresa a partir del dominio del email y **cambia la empresa de la persona**. En la importación creó 125 empresas como `yahoo.es` o `hotmail.es` y movió 235 contactos de empresa. Se deshizo todo. Antes de otra carga de personas, desactívalo: menú *Workflows*, abrir el workflow y pulsar *Desactivar*. La API no puede hacerlo.
2. Al crear un **pedido de venta con presupuesto**, el servidor copia las líneas del presupuesto como líneas de pedido y genera activos a partir de ellas. Esto ocurre en la misma petición y no viene de las apps de este repositorio. Al importar desde Zoho, los pedidos, las líneas y los activos ya existen, así que salieron 506 líneas y 746 activos duplicados, que se borraron.
3. Las funciones `inherit-*` rellenan las relaciones vacías desde los registros padre. Por eso hay que corregir las relaciones después del punto 1.

## 11. Rendimiento y réplicas en Railway (16/12/2026)

- El servicio **Twenty** funciona con **2 réplicas** en `europe-west4`. Railway reparte las peticiones entre las dos. Así una ráfaga de consultas al abrir una página ya no se queda esperando en un único proceso de Node.
- Railway no admite réplicas en un servicio con volumen. Por eso se **desconectó el volumen** `twenty-volume`, que estaba montado en `/app/packages/twenty/data`.
  - Los ficheros de Twenty (funciones, componentes, fotos y adjuntos) ya se guardaban en el **bucket S3 de Railway**. No hubo que migrar nada.
  - Antes de desconectarlo se hizo una copia del volumen: «Antes de quitar el volumen (2026-12-16)», id `019ea93e-90ce-4ac7-90b6-9242c546bc5a`, 1057 MB.
  - El volumen no se ha borrado. Se puede volver a conectar o borrar más adelante.
  - **No vuelvas a conectar un volumen a Twenty sin quitar antes las réplicas**: el despliegue falla.
- Se activó `pg_stat_statements` en Postgres para localizar consultas lentas.
- El **worker** sigue con una sola réplica.
- Cada réplica usa unos 1 GB de RAM. La segunda réplica duplica el coste de memoria de Twenty.

## 12. Moneda y formato español (17/12/2026)

- Todos los campos de importe usan **euro** por defecto y el icono de euro. Se muestran con el importe completo y 2 decimales, no abreviados («1,2k»).
- El formato de números (1.234,56) y de fechas es una **preferencia de cada usuario** (*Ajustes → Experiencia*). La función `member-defaults` pone formato español a cada usuario nuevo: números 1.234,56, fechas día/mes y 24 horas. Solo cambia lo que el usuario tenga en «Sistema».
- Twenty muestra siempre el símbolo **delante** del importe («€1.234,56»). No se puede cambiar sin modificar Twenty.

## 13. Sincronización Zoho → Twenty durante la migración (17/12/2026)

Mientras se usen los dos CRM, **Zoho manda**: lo que cambia en Zoho se copia a Twenty. Lo que se edite en Twenty sobre registros que vienen de Zoho se pisa en la siguiente pasada si ese registro cambia en Zoho.

**Dónde corre.** Servicio **`zoho-sync`** de Railway: un cron con el código de `tools/zoho-import`.
- El servicio está **fijado a un commit** de la rama `claude/busy-davinci-c4t66u`. Sin fijar, Railway reconstruía desde `main` (que no tiene este código) cada vez que se cambiaba una variable, y esa construcción fallaba.
- Para desplegar un cambio del sync hay que volver a fijar el servicio al commit nuevo: en Railway, *Settings → Source*, o con `connect-service-source` y `commitSha`.
- Se lanza cada hora de 6 a 19 UTC en días laborables (`5 6-19 * * 1-5`).
- Solo trabaja en las horas pares de 8 a 20 de Madrid. Así funciona igual con horario de verano y de invierno.
- Desde Railway se puede lanzar a mano con *Run now*, con `SYNC_FORCE=1` si es fuera de horario.

**Qué hace en cada pasada** (`sync.py`):
1. Descarga de Zoho lo creado o editado desde **la penúltima pasada, con 30 minutos de margen**. Así, si una pasada falla, la siguiente recoge sus cambios. El lunes a las 8 mira desde el viernes por la tarde.
2. De los presupuestos y pedidos que han cambiado, descarga también sus líneas, comisiones y técnicos.
3. Lo pasa por los mismos importadores de la migración, que crean o actualizan por `zohoId`. Módulos: grupos empresariales, personal, productos, cuentas, contactos, posibles clientes, tratos, presupuestos, pedidos, activos, sedes, hitos de facturación, tareas, llamadas y reuniones.
4. Manda a la papelera de Twenty:
   - las líneas que ya no están en esos presupuestos y pedidos;
   - lo que se ha borrado en Zoho. Se puede restaurar desde la papelera.
5. Manda a la papelera las líneas y activos que la automatización de Twenty genera al crear un pedido con presupuesto: ya vienen de Zoho.
6. Asigna los propietarios (`assign_owners.py`).

**Protecciones.**
- Si un contacto nuevo de Zoho trae un correo que ya tiene otro contacto de Twenty, ese correo entra como adicional.
- Si una cuenta nueva trae una web que ya tiene otra empresa, la web se guarda en *Datos de Zoho*.
- Así no se fusionan registros distintos.

**Variables del servicio:**

| Variable | Valor |
|---|---|
| `ZOHO_CLIENT_ID`, `ZOHO_CLIENT_SECRET` | Self Client de https://api-console.zoho.eu (solo lectura) |
| `ZOHO_REFRESH_TOKEN` | Del Self Client, con los permisos `ZohoCRM.modules.READ,ZohoCRM.settings.READ,ZohoCRM.users.READ,ZohoCRM.coql.READ` |
| `TWENTY_API_KEY` | Clave de API de Twenty «sync zoho» |
| `TWENTY_URL` | `https://twenty-production-c1f0d3b9.up.railway.app` |
| `SYNC_FORCE`, `SYNC_SINCE` | Opcionales: forzar fuera de horario / desde una fecha ISO |

**Prueba del 17/12/2026.** Pasada manual desde el 16/12 a las 15:00:
- 7 productos, 3 cuentas, 6 contactos, 1 posible cliente, 16 tratos, 2 presupuestos y 4 pedidos (con sus líneas, comisiones y técnicos);
- 774 activos, 5 hitos, 25 tareas, 19 llamadas y 15 reuniones.

Sin errores, en unos 7 minutos.

**Primera pasada desde Railway (17/12/2026, 14:27 Madrid):**
- 3 cuentas, 2 contactos, 1 posible cliente, 15 tratos, 2 presupuestos y 4 pedidos;
- 771 activos, 5 hitos, 23 tareas, 17 llamadas y 10 reuniones.

Sin errores, en 6 minutos.

**Al terminar la migración:** borrar el servicio `zoho-sync` y revocar el Self Client en Zoho.

## 14. Imputación de horas en las tareas (17/12/2026)

Cada tramo de trabajo es una **Imputación de horas** (`timeEntry`): inicio, fin, minutos, horas,
origen (Cronómetro / Manual), técnico, tarea, ticket y empresa.

- **Pestaña «Tiempo» de la tarea**:
  - **Iniciar / Pausar**: cronómetro del usuario conectado, con contador en vivo.
    Al iniciar uno se para cualquier otro cronómetro suyo que siga en marcha.
  - **Imputar a mano**: fecha, hora de inicio, horas y minutos, técnico (por defecto, uno mismo) y concepto.
  - Lista de registros con su origen y botón de borrar (va a la papelera).
- **Automatización `time-entry-automation`** (en cada alta, cambio o borrado de una imputación):
  - cuadra fin, minutos y horas: si se editan los minutos se mueve el fin; si se edita el fin se recalculan los minutos;
  - rellena el **ticket** a partir de la tarea;
  - rellena la **empresa** con la del ticket o, si no hay ticket, con la empresa (o la empresa de la persona) vinculada a la tarea;
  - pone de técnico a quien la crea si viene vacío;
  - suma las horas cerradas en **«Horas imputadas»** de la tarea y del ticket.
  - No toca el estado del ticket, así que no envía avisos al cliente.
- **Consultar el tiempo**, en el menú *Soporte*:
  - **Informe de horas**: rango Desde/Hasta (con atajos Hoy, Esta semana, Este mes, Mes pasado y Este año), agrupado por Técnico, Empresa, Ticket o Tarea.
    - Cada grupo muestra horas, tiempo, nº de registros y %, y se despliega con sus registros.
    - **Copiar CSV** copia el detalle (separado por «;») para pegarlo en Excel.
  - **Imputaciones de horas**: tabla con la suma de horas al pie, filtrable por Inicio, Técnico, Empresa, Ticket o Tarea.
- **Prueba en producción** (ticket TCK-000004 de demo, datos de prueba borrados después):
  - cronómetro de 30 min → 0,50 h;
  - manual de 45 min → fin calculado, 0,75 h;
  - totales de tarea y ticket: 1,25 h;
  - al iniciar un segundo cronómetro se para el primero;
  - al borrar, los totales vuelven a 0;
  - no se envió ningún mensaje.
- **Desde el MCP de Twenty**, en modo directo (`/mcp?mode=direct`), o en modo meta con `execute_tool`:
  - **`app_time_report`**: informe entre dos fechas (hora de Madrid), agrupado por técnico, empresa, ticket o tarea; filtros por técnico, empresa o ticket (TCK-000004 o 4); `includeEntries` devuelve el detalle.
  - **`app_log_time`**: imputa horas a mano en una tarea, o en la tarea de resolución de un ticket.
  - **`app_start_timer`** / **`app_stop_timer`**: cronómetro de quien llama; con una API key hay que indicar `technician`.
  - Las operaciones del objeto también salen: `find_many_time_entries`, `group_by_time_entries`, `create_one_time_entry`…
  - En el modo por defecto (`/mcp`), las funciones de las apps no se listan; los datos se leen con `find_records` / `group_records` y `objectName: "timeEntry"`.
- **Corrección del 17/12**:
  - la automatización ahora relee la imputación antes de tocarla, porque los eventos pueden llegar desordenados;
  - ya no mueve el fin cuando los minutos ya cuadran (antes un tramo de menos de 30 s quedaba en 0);
  - al iniciar un cronómetro solo se paran los empezados antes.
- **Recordatorio de cronómetro en marcha.** Twenty no deja que una app ponga un widget flotante sobre todas las páginas, así que el aviso es un botón con forma de reloj, fijo arriba a la derecha en todas las páginas:
  - **Sin cronómetros en marcha:** solo el reloj, sin texto (al pasar el ratón pone «Cronómetro de horas»).
  - **Con algún cronómetro en marcha:** reloj con play, en el mismo sitio. Sin texto ni punto: Twenty mueve de sitio los botones con texto. Twenty solo destaca el fondo de sus botones nativos (Crear, campañas); una app no puede.
  - Al pulsarlo se abre el panel lateral con tu cronómetro: contador en vivo, **Pausar** y **Abrir tarea**. Debajo salen los cronómetros en marcha del equipo.
  - Lo cambia la automatización de las imputaciones cada vez que se arranca, para o borra un cronómetro (también desde el MCP). Para eso el rol de la app tiene el permiso **Diseños** (`LAYOUTS`) y nada más de ajustes.
  - Twenty no tiene botones por usuario: el botón es de todo el espacio de trabajo y se enciende si corre **cualquier** cronómetro. El panel dice de quién es.
  - Al desplegar la app el botón vuelve a reposo; se corrige solo con el siguiente arranque o parada, o al abrir el panel.
  - Puede hacer falta recargar la página (F5) para ver el cambio de icono.
  - El acceso en rojo en los favoritos del menú lateral (versión anterior) ya no se crea; los que queden se borran al abrir el panel o la pestaña «Tiempo» de una tarea.

## 15. Conversaciones de WhatsApp y correo por SKAI, con la interfaz nativa de Twenty (17/12/2026)

SKAI entra en Twenty como un canal de mensajería más, igual que el correo: los hilos salen en las fichas de **Contacto**, **Cuenta** y **Oportunidad** y en la búsqueda, y se escribe desde **Nuevo mensaje** en la ficha del contacto o respondiendo dentro del hilo. Por detrás todo sale por la API de SKAI (campañas a demanda), no por SMTP ni por Meta.

### Puesta en marcha (una vez)

1. *Ajustes → Aplicaciones → SKAI para Twenty → Conexiones*.
2. **Añadir conexión** en **SKAI · WhatsApp** y pegar la clave de API de SKAI (`skapi_…`, con `campaigns:launch`).
3. Lo mismo en **SKAI · Correo**. Twenty admite un solo canal por conexión, así que son dos conexiones; la clave puede ser la misma.

Al pegarla se comprueba con `GET /v1/me` (que valga y que pueda lanzar campañas) y se crea el canal:
- **WhatsApp (SKAI)**: estilo chat (burbujas), casa los contactos por teléfono, un hilo por número.
- **Correo (SKAI)**: estilo correo, casa los contactos por correo, un hilo por ticket o por conversación.
- Los dos son visibles para todo el equipo, como una bandeja compartida.

### Cómo funciona

- **Nuevo mensaje / responder**: crea una *Comunicación SKAI* (marcada «Escrita en la conversación») y la lanza en el acto por la campaña a demanda del canal (`SKAI_CAMPAIGN_WHATSAPP` o `SKAI_CAMPAIGN_EMAIL`) con `{{mensaje}}`, `{{asunto}}`, `{{nombre}}`… Si SKAI la rechaza, Twenty no la da por enviada y enseña el motivo.
  - WhatsApp va al **móvil** del contacto (un fijo no tiene WhatsApp).
  - Sin adjuntos por ahora: la API de SKAI no los admite.
- **Avisos de tickets y pestaña SKAI**: lo que sale por WhatsApp o correo se copia también al hilo del contacto, así la conversación tiene todo el historial.
- **Lo que cuenta SKAI después** (cada 5 minutos, `skai-sync`): si no se entregó o cómo acabó la conversación (el resultado de la campaña, p. ej. «Enterado») entra en el hilo como mensaje del **Asistente SKAI**.
- **Llamadas**: no caben en el chat nativo. Se piden desde la pestaña **SKAI** (abajo).
- **Correo**: SKAI no envía correo hasta verificar el dominio de Solverkey; mientras tanto el canal de correo devolverá ese error.

### Límite de esta fase

La API de SKAI solo lanza campañas y da su estado. No da los mensajes de la conversación ni las respuestas del cliente, ni deja escribir texto libre dentro de la ventana de 24 h. Por eso:
- las respuestas del cliente y lo que le dice el agente **no** aparecen en Twenty (se ven en SKAI → Conversaciones);
- cada mensaje que se escribe en Twenty sale como un lanzamiento de la campaña (plantilla en WhatsApp).

Lo que falta en la API de SKAI está en `docs/SKAI-API-CONVERSACIONES.md`. Cuando exista, entra por el mismo canal sin cambiar nada en las fichas.

### Pestaña «SKAI» (sustituye al botón y al panel lateral «SKAI»)

En **Contacto, Cuenta, Trato, Presupuesto, Tarea y Ticket** hay una pestaña **SKAI** con la conversación como un chat: arriba el hilo (lo último abajo), abajo el redactor con **WhatsApp / Correo / Llamada**, el contacto, su teléfono o correo y el texto.

- En **Llamada** se escribe el **objetivo**; queda en el hilo igual que un mensaje, con su estado (programada, en curso, hecha) y el resultado.
- Cada mensaje es una *Comunicación SKAI* ligada a la ficha desde la que se escribió y además al contacto y a la cuenta (y al ticket o al trato si la ficha lo tiene), así que aparece en todas esas fichas.
- A quién se puede escribir: Contacto → él mismo; Cuenta → sus contactos; Trato → la persona de contacto y los de la cuenta; Presupuesto → su contacto y los de la cuenta; Ticket → el solicitante y los de la cuenta; Tarea → los del ticket o los de los destinos de la tarea.
- Los WhatsApp y correos también se copian a la pestaña nativa **Mensajes** del contacto.
- El historial anterior a los canales se trae con la herramienta MCP `skai_channel_status` y `backfill: true` (solo copia; no envía nada).

### Sin pestaña «Mensajes» ni botón «Enviar correo electrónico» (17/12/2026)

Como la conversación va en la pestaña **SKAI**, se ha quitado la pestaña nativa **Messages/Mensajes** de las fichas de Contacto, Cuenta y Trato, y se ha desanclado el botón **Enviar correo electrónico** de esas tres fichas (sigue en el menú ⋮ y en Cmd+K). Es configuración del workspace, no de la app: se hizo con la API de metadatos (`destroyPageLayoutTab` y `updateCommandMenuItem` con `isPinned: false`). Para volver atrás: *Ajustes → Modelo de datos → (objeto) → Diseño de la ficha* para añadir de nuevo la pestaña con el widget de correos, y fijar otra vez el botón desde el menú ⋮.

## 16. Interfaz más fluida: servicio «twenty-edge» delante de Twenty (18/12/2026)

Twenty servía los ~1.000 archivos de su interfaz **sin comprimir** y con `Cache-Control: max-age=0`, así que en cada carga o recarga el navegador volvía a preguntar por todos (~1.100 respuestas 304). Ahora la dirección de siempre (`twenty-production-c1f0d3b9.up.railway.app`) apunta a un servicio **Caddy** (`twenty-edge`, imagen `caddy:2.10-alpine`) que reenvía todo a Twenty por la red privada (`http://twenty.railway.internal:3000`) y:

- **comprime** (zstd/gzip) HTML, JS, CSS, JSON y SVG: el archivo principal baja de 1,3 MB a ~350 KB;
- marca los archivos de `/assets/` (llevan una huella en el nombre) como `public, max-age=31536000, immutable`, solo si la respuesta es de verdad JS/CSS/fuente/imagen (si falta un archivo, Twenty devuelve la página HTML y eso no se guarda);
- deja pasar sin búfer las respuestas en streaming (`flush_interval -1`).

Medido con un navegador automático: recargar pasa de ~38 s a ~2,6 s (con la red lenta del contenedor de pruebas; la proporción es lo que cuenta).

Configuración: la variable `CADDYFILE` del servicio (copia en `infra/twenty-edge/Caddyfile`), `UPSTREAM`, `UPSTREAM_HOST` y `PORT=8080`; el comando de arranque escribe el Caddyfile y arranca Caddy. Twenty ya no tiene dominio público propio.

**Volver atrás**: borrar el dominio de `twenty-edge` y renombrar/generar en el servicio **Twenty** el dominio `twenty-production-c1f0d3b9.up.railway.app` (puerto 3000). Corte de unos 20 segundos.

## 17. Actualización de Twenty 2.71 → 2.73 (18/12/2026)

Motivo: el desplazamiento rápido en las vistas de lista iba a saltos. El servidor responde rápido (POST /graphql p50 ≈ 74 ms), así que la causa está en cómo pinta la tabla el navegador. La 2.72 y la 2.73 traen mejoras en eso: lista sin parpadeo al cargar y desplazar, página y total pedidos a la vez, sin recuento total cuando no hace falta, y solo el agregado que se muestra en las columnas de relación.

- **Copia previa de Postgres**: «Antes de actualizar Twenty 2.71 a 2.73» (id `639cb8de-e408-45a1-a0e1-2e21d4bf8072`, 1,3 GB).
- Imagen `twentycrm/twenty:v2.73.0` en **Twenty** (2 réplicas) y **Twenty Worker**, solo en *production*. *Staging* sigue en 2.71.0.
- La migración se ejecuta al arrancar. Las dos réplicas la lanzaron a la vez y una falló por clave duplicada (`searchFieldMetadata`), porque la otra ya la había creado. La otra terminó bien: «2 workspace(s) succeeded, 0 failed». No hay nada pendiente.
- Comprobado después:
  - healthz;
  - REST de empresas, tickets, imputaciones y mensajes SKAI;
  - herramientas MCP de la app;
  - el Worker procesando trabajos;
  - `twenty app plan` de la app SKAI sin cambios pendientes.
- En el filtro de estado de la vista «Tareas de soporte» se añadió «Hecho» desde la interfaz. El código se ha alineado para que un despliegue no lo revierta.

**Volver atrás**:
1. Poner la imagen `twentycrm/twenty:v2.71.0` en Twenty y Worker.
2. Restaurar la copia `639cb8de-…` en Postgres. La migración de metadatos no es reversible solo con cambiar la imagen.
3. Se pierden los datos creados después de la copia.
