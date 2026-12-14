# Revisión del CRM (Twenty en Railway)

Fecha: 14/12/2026. Alcance:
- infraestructura en Railway;
- *Custom application* del workspace (descargada en `apps/workspace-custom/`);
- integración con SKAI.

Cada punto lleva su estado.

## 1. Críticos (ya corregidos)

| # | Hallazgo | Impacto | Estado |
|---|---|---|---|
| 1.1 | **Las logic functions estaban desactivadas.** Faltaba `LOGIC_FUNCTION_TYPE`; el worker registraba *"Logic function execution is disabled"*. | Ninguna función, automatización ni código de workflow se ejecutaba. Por eso no funcionaba lo de SKAI que había. | ✅ `LOGIC_FUNCTION_TYPE=LOCAL` en *Twenty* y *Twenty Worker* (producción). Verificado. |
| 1.2 | **Sin copias programadas de Postgres** en Railway. | Un error o un borrado no se puede deshacer. | ⚠️ Copia manual hecha antes de instalar (*"Antes de instalar SKAI para Twenty"*). **Falta programar copias diarias** (Railway → Postgres → Backups → Schedule). Ver §6. |
| 1.3 | `api.holasoyskai.com`, la URL de la documentación de la API, **no existe en DNS**. La API responde en `https://app.holasoyskai.com/api/v1`. | Cualquier integración que siga la documentación falla. | ✅ La app usa la URL buena. ⚠️ Hay que corregirlo en SKAI (DNS o docs). |

## 2. Modelo de datos (Custom application)

29 objetos propios. Problemas de diseño, de más a menos grave:

1. **Relaciones en abanico.** Casi todos los objetos tienen relación con Cuenta, Persona, Oportunidad, Presupuesto, Pedido y Activo «por si acaso».
   - Resultado: Cuenta tiene **27** campos inversos, Persona **28** y Oportunidad **28**. Las fichas son enormes y los datos se contradicen: un caso puede apuntar a la cuenta A y a un pedido de la cuenta B.
   - **Recomendación:** cada objeto tiene un padre natural (pedido → presupuesto → oportunidad → cuenta). Quitar las relaciones redundantes y dejar que la herencia (§3) rellene la cuenta para filtrar.
2. **Relaciones al revés.**
   - `site.asset` es *muchos a uno*: cada sede pertenece a un activo y el activo tiene muchas sedes (`asset.sedes`). Debería ser al revés: una sede tiene muchos activos.
   - Por eso `asset.site` se creó aparte como **texto**.
   - `businessGroup` tiene relaciones *muchos a uno* hacia cuenta, persona, presupuesto, pedido, oportunidad y activo. Un grupo empresarial agrupa cuentas; no debería «pertenecer» a una.
3. **Texto donde debería haber relación o campo compuesto.**
   - `asset.site` (texto).
   - Emails y teléfonos en `staffMember` y `callLog` como texto: no se puede llamar ni escribir desde Twenty, ni buscar por número.
   - `supportCase.category` (texto libre).
4. **`companyGroup` repetido.** Es un select con las mismas opciones en Cuenta, Persona, Oportunidad, Activo, Sede, Caso, Mensaje… Debería existir solo en Cuenta (o ser la relación con *Grupo empresarial*).
5. **Duplicados de soporte.**
   - `supportMessage` y `skaiDispatch` guardan lo mismo: canal, destino, campaignId, launchId e idempotencyKey.
   - `supportCase`, `supportMessage` y `supportFaq` quedan sustituidos por *Ticket*, *Seguimiento*, *Comunicación SKAI* y *Artículo KB* de la app.
   - Todos sus datos eran de prueba (`[PRUEBA]`).
   - ✅ **Borrados el 14/12/2026** con tu visto bueno, tras una copia («Antes de borrar el soporte antiguo»).
6. ✅ Borrada la logic function `new-tool` (era la plantilla de ejemplo).
7. ✅ Borradas las vistas de prueba («Tickets de prueba», «FAQ de prueba»), con el resto de vistas del módulo antiguo.

**Limpieza hecha (14/12/2026).**
- Borrados `supportCase`, `supportMessage`, `supportFaq` y `skaiDispatch`, con sus vistas, menús, campos inversos y pestañas («Tickets» y «SKAI» en Cuenta y Persona, «Conversación»), y los widgets «Historial SKAI» y «Acciones SKAI».
- Borrados el menú «Soporte» y el enlace «Campañas SKAI».
- Desinstalada la app «Borradores SKAI».
- Su lugar lo ocupa la pestaña **Soporte** de la app en Cuenta, Contacto y Activo, y la carpeta **Soporte SKAI** dentro de la sección *Workspace* del menú.
- Queda una cuenta «[PRUEBA] Oficina de demostración» con un contacto, anterior a este trabajo: bórrala si ya no la usas.

## 3. Herencia de relaciones

- **Servidor.** ✅ Ver ARQUITECTURA.md §4. Funciona con 15 objetos y está verificada: Presupuesto → Pedido → Activo hereda cuenta, oportunidad y contacto.
- **UI.** El widget «Activos de la cuenta» de la ficha de Cuenta es un widget de campo en modo `TABLE` con su propia vista.
  - Al añadir desde ahí, Twenty puede abrir el alta sin la cuenta puesta. Ese es el síntoma que comentabas.
  - **Prueba:** cambiarlo a la presentación por defecto de la relación (tarjetas), donde «+ Añadir» crea el activo ya vinculado. Hay que validarlo en la UI.

## 4. SKAI

| # | Hallazgo | Estado |
|---|---|---|
| 4.1 | La pestaña SKAI («Preparar acción SKAI → Crear borrador») solo guardaba un registro; no enviaba nada. | ✅ Sustituida por *Comunicaciones SKAI*: estado **Enviar** → lanza la campaña y sigue la entrega. |
| 4.2 | La clave de API de SKAI no tenía el permiso `campaigns:launch`. | ✅ Clave nueva guardada en Twenty (`SKAI_API_KEY`). |
| 4.3 | Agente *Soporte IT*: sin prompt, sin base de conocimiento, sin spoke y modelo gemma-4-31b. | ✅ Prompt aplicado (`docs/PROMPT-SOPORTE-IT.md`) y spoke conectado (10 tools). ⏳ Valorar un modelo más capaz para llamar a herramientas encadenadas. |
| 4.4 | Su ubicación «Circular Universe» estaba desactivada, sin canales ni salientes. | ✅ Activada, con WhatsApp, salientes y remitente de correo. ⏳ Asignar en el panel el WhatsApp de pruebas +34 941 71 02 28 y un número de voz con salida. |
| 4.5 | *Soporte IT* no tenía campañas a demanda. | ✅ Creadas las 3 (consentimiento: cliente existente) y sus ids en Twenty. Llamada publicada; WhatsApp y correo en borrador hasta 4.4 y un dominio de correo propio (ver DESPLIEGUE §4). |

## 5. Pruebas hechas en producción (14/12/2026)

Todos los registros de prueba se borraron después.

- **Ticket.**
  - Se genera TCK-000001.
  - Urgencia alta e impacto medio dan P2, con SLA de 4 h y 8 h.
  - La respuesta pública lo pasa a *En curso* y fija la primera respuesta.
  - La solución lo pasa a *Resuelto*, copia el texto a la resolución y marca el SLA *Cumplido*.
- **MCP** (`/s/skai/mcp`).
  - `initialize`, `tools/list` y las tools responden.
  - Por teléfono identifica al contacto.
  - Crea TCK-000002 y lo consulta.
  - Añade un comentario.
  - Un ticket de otra persona no es visible.
- **Envío SKAI en seco.** Sin clave, queda en *Fallido* con el motivo y no sale nada.
- **Herencia.** Un pedido creado solo con el presupuesto recibe cuenta, oportunidad y contacto. Un activo creado solo con ese pedido recibe presupuesto y cuenta.

### Segunda ronda: activos, manuales y avisos (14/12/2026)

Con una cuenta, un contacto (teléfono 600111222), dos activos (fibra y centralita), un manual, un aviso y una FAQ interna, todos `[PRUEBA]` y ya borrados:
- `identificar_usuario` reconoce al contacto, su empresa, sus 2 activos y el aviso de corte de fibra.
- «No me entran llamadas en el teléfono de la oficina» → `buscar_activos` pone la centralita primero.
- `ficha_activo` lista el manual; `buscar_soluciones` devuelve el fragmento «Desvío de llamadas»; `leer_articulo` con apartado «no da tono» devuelve la sección de reinicio.
- La FAQ interna no sale («No tengo acceso a ese artículo»).
- `crear_ticket` con `activo_id` abre TCK-000001 en P1 con cuenta, activo y canal teléfono.
- 11 pruebas unitarias (`src/mcp/__tests__/assets.test.ts`) en verde.

## 6. Otras recomendaciones

- **Copias:** programar copias diarias de Postgres con 7–14 días de retención. Probar una restauración en *staging*.
- **Staging:** tiene su propia base de datos, casi vacía. Úsalo para probar `twenty app apply --remote staging` antes de producción.
- **Repo:** `packages/` es Twenty de junio de 2025 y no se usa. Conviene borrarlo o dejarlo en una rama para que nadie crea que se despliega.
- **Versionado de la UI:** repetir `twenty app pull` en `apps/workspace-custom/` tras cambios grandes en la UI y hacer commit. Así queda historial de quién cambió el modelo.
