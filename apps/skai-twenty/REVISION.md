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
   - Todos sus datos son de prueba (`[PRUEBA]`).
6. Existe una logic function `new-tool` sin código fuente (restos de una prueba).
7. Hay vistas de prueba en el menú: «Tickets de prueba» y «FAQ de prueba».

**Propuesta de limpieza.** Requiere tu visto bueno, porque borra datos y campos:
- archivar o borrar `supportCase`, `supportMessage`, `supportFaq`, `skaiDispatch` y sus vistas, menús y pestañas («Tickets» y «SKAI» en Cuenta y Persona);
- desinstalar la app «Borradores SKAI».

Los datos de prueba no merece la pena migrarlos.

## 3. Herencia de relaciones

- **Servidor.** ✅ Ver ARQUITECTURA.md §4. Funciona con 15 objetos y está verificada: Presupuesto → Pedido → Activo hereda cuenta, oportunidad y contacto.
- **UI.** El widget «Activos de la cuenta» de la ficha de Cuenta es un widget de campo en modo `TABLE` con su propia vista.
  - Al añadir desde ahí, Twenty puede abrir el alta sin la cuenta puesta. Ese es el síntoma que comentabas.
  - **Prueba:** cambiarlo a la presentación por defecto de la relación (tarjetas), donde «+ Añadir» crea el activo ya vinculado. Hay que validarlo en la UI.

## 4. SKAI

| # | Hallazgo | Estado |
|---|---|---|
| 4.1 | La pestaña SKAI («Preparar acción SKAI → Crear borrador») solo guardaba un registro; no enviaba nada. | ✅ Sustituida por *Comunicaciones SKAI*: estado **Enviar** → lanza la campaña y sigue la entrega. |
| 4.2 | La clave de API de SKAI no tiene el permiso `campaigns:launch` (responde 403 `insufficient_scope`). | ⏳ Hay que concederlo en SKAI. |
| 4.3 | Agente *Soporte IT*: sin prompt, sin base de conocimiento, sin spoke y modelo gemma-4-31b. | ⏳ Prompt listo en `docs/PROMPT-SOPORTE-IT.md`; falta aplicarlo y conectar el spoke. |
| 4.4 | Su ubicación «Circular Universe» está **en desarrollo, desactivada**, sin canales ni salientes. El WhatsApp de Solverkey (+34 941 54 05 40) está en la ubicación de *Centralita*. | ⏳ Decidir qué ubicación y qué agente envían y atienden. |
| 4.5 | *Soporte IT* no tiene campañas a demanda. | ⏳ Crear 3 (WhatsApp, correo y llamada) cuando esté 4.4 y la base de consentimiento. |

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

## 6. Otras recomendaciones

- **Copias:** programar copias diarias de Postgres con 7–14 días de retención. Probar una restauración en *staging*.
- **Staging:** tiene su propia base de datos, casi vacía. Úsalo para probar `twenty app apply --remote staging` antes de producción.
- **Repo:** `packages/` es Twenty de junio de 2025 y no se usa. Conviene borrarlo o dejarlo en una rama para que nadie crea que se despliega.
- **Versionado de la UI:** repetir `twenty app pull` en `apps/workspace-custom/` tras cambios grandes en la UI y hacer commit. Así queda historial de quién cambió el modelo.
