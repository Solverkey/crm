# SKAI para Twenty

App de Twenty que añade:
- **Helpdesk tipo GLPI**: tickets con prioridad por matriz, SLA, seguimientos, categorías y base de conocimiento.
- **Comunicaciones por SKAI**: WhatsApp, correo y llamada con campañas a demanda.
- **Servidor MCP** para que el agente de SKAI *Soporte IT* identifique al cliente y su servicio afectado, le guíe con FAQs, manuales y avisos, y abra y consulte tickets.
- **Herencia automática** de cuenta, contacto, oportunidad, presupuesto y pedido.

| Documento | Contenido |
|---|---|
| [ARQUITECTURA.md](ARQUITECTURA.md) | Diseño: modelo, lógica, MCP |
| [REVISION.md](REVISION.md) | Revisión del CRM montado y pendientes |
| [docs/DESPLIEGUE.md](docs/DESPLIEGUE.md) | Instalación y configuración (Twenty, SKAI, spoke) |
| [docs/PROMPT-SOPORTE-IT.md](docs/PROMPT-SOPORTE-IT.md) | Prompt del agente |

Desarrollo y comandos: ver [SETUP.md](SETUP.md).

```bash
yarn install
```

```bash
npx twenty app build
```

```bash
npx twenty app apply --remote prod
```
