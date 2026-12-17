# API de SKAI: lo que falta para llevar las conversaciones a Twenty

**Para:** quien desarrolle la API pública de SKAI (`/v1`).
**Para qué:** que el canal «WhatsApp (SKAI)» y «Correo (SKAI)» de Twenty sea una bandeja de verdad, en las dos direcciones. Hoy Twenty ya pinta los hilos y envía por la API; solo le falta saber qué se habla y poder contestar.

La API de hoy solo **lanza** campañas a demanda y da su estado (`status`, `delivery_status`, `outcome`). Faltan tres cosas.

## 1. Avisos de mensajes (webhook)

SKAI llama a una URL nuestra cada vez que hay un mensaje en una conversación, del cliente, del agente o de una persona del panel.

- **Alta:** `POST /v1/webhooks` con `url`, `events` (`["conversation.message.created", "conversation.updated"]`) y, opcional, `agent_ids`. Devuelve el `secret` para firmar.
- **Firma:** cabecera `SKAI-Signature: t=<unix>,v1=<hmac_sha256(secret, t + "." + cuerpo)>`. Reintentos con espera creciente durante 24 h si no contestamos `2xx`.
- **Cuerpo** de `conversation.message.created`:

```json
{
  "id": "evt_…",
  "type": "conversation.message.created",
  "created_at": "2026-12-17T10:00:00Z",
  "data": {
    "conversation_id": "conv_…",
    "agent_id": "a1a1…",
    "channel": "whatsapp",
    "direction": "inbound",
    "author": "contact",
    "message": {
      "id": "msg_…",
      "text": "Hola, sigue sin funcionar la impresora",
      "sent_at": "2026-12-17T09:59:58Z",
      "attachments": [{ "filename": "foto.jpg", "content_type": "image/jpeg", "size": 123456, "url": "https://… (firmada, 1 h)" }]
    },
    "contact": { "handle": "+34612345678", "name": "Ana" },
    "business": { "handle": "+34900000000" },
    "launch": { "campaign_id": "c1c1…", "launch_id": "l1l1…", "reference": "<id de la Comunicación SKAI>" },
    "subject": null
  }
}
```

- `direction`: `inbound` (del cliente) u `outbound` (del agente o del panel). `author`: `contact`, `agent` (el asistente) o `operator` (una persona).
- `launch` solo si la conversación nació de un lanzamiento: así Twenty la pega al hilo correcto con la `reference`.
- En **correo**, `subject` y `message.text` en texto plano (y `html` opcional). En **llamadas**, un evento al acabar con la **transcripción** y el **resumen** como mensajes (`author: "agent"` / `"contact"`).
- `conversation.updated`: cambios de estado (`active`, `completed`, `escalated`…) y el `outcome`.

Alternativa sin webhook (peor, pero sirve): `GET /v1/conversations?updated_since=…&agent_id=…` paginado, y `GET /v1/conversations/{id}/messages`. Twenty lo consultaría cada minuto.

## 2. Escribir en una conversación abierta

`POST /v1/conversations/{id}/messages` con `Idempotency-Key`:

```json
{ "text": "Le llamamos en 10 minutos", "attachments": [], "pause_agent": true }
```

- Lo mismo que hace hoy el panel al **intervenir** en WhatsApp: texto libre dentro de la ventana de 24 h, que cuenta en el cupo de 1.000 mensajes de servicio.
- Si la ventana está cerrada: `409 whatsapp_window_closed`. Twenty entonces ofrecerá lanzar la campaña (plantilla), como hoy.
- `pause_agent`: que el asistente deje de contestar mientras habla una persona (la toma de control del panel). Y `POST /v1/conversations/{id}/resume_agent` para devolvérsela.
- En correo: responde en el mismo hilo (`In-Reply-To`), con `subject` opcional.
- Respuesta `201` con el `message.id` (Twenty lo guarda para no duplicar cuando llegue también por el webhook).

## 3. Buscar la conversación de un contacto

`GET /v1/conversations?channel=whatsapp&contact=+34612345678&status=active` para que Twenty sepa si hay una conversación abierta a la que contestar o si tiene que lanzar una plantilla.

## Permisos

- `conversations:read` para leer y recibir el webhook.
- `conversations:write` para escribir (como `campaigns:launch`, fuera de «todos los permisos», porque sale al exterior).

## Qué hace Twenty con esto

Ya está hecho en la app «SKAI para Twenty» (`src/lib/skai-channel.ts`):
- el webhook entra por una ruta de la app, se verifica la firma y cada mensaje se mete en el hilo con `ingestMessages` (sin duplicados: la clave es el `message.id`);
- responder en el hilo usará el endpoint 2 si la conversación está abierta, y la campaña si no;
- los hilos se casan con el contacto por teléfono o correo, y con el ticket por la `reference`.
