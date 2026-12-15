#!/usr/bin/env python3
"""Entorno de demostración del soporte (SKAI para Twenty).

    python3 scripts/demo.py crear  --telefono 690800048 --nombre "David" --apellidos "Oliván"
    python3 scripts/demo.py borrar

Crea 3 cuentas «[DEMO] …» con contactos, activos, documentación y tickets en
todos los estados. La persona indicada es contacto (con su teléfono) solo de
la Clínica, para probar al agente Soporte IT llamando o escribiendo: ninguna
otra cuenta tiene un contacto con ese número, así que la identifica directa.

Seguridad:
- Los demás contactos no llevan teléfono (correos @example.com): nunca se
  manda nada a un número ajeno.
- Los tickets de historial llevan «Avisar al solicitante» desactivado.
- Toda la documentación va ligada a una cuenta [DEMO]: los clientes reales
  nunca la ven por el MCP.

`borrar` elimina definitivamente todo lo que cuelga de las cuentas «[DEMO]».

Variables de entorno: TWENTY_URL (por defecto, producción) y TWENTY_API_KEY.
"""

import argparse
import json
import os
import sys
import time
import urllib.parse
import urllib.request

URL = os.environ.get("TWENTY_URL", "https://twenty-production-c1f0d3b9.up.railway.app").rstrip("/")
KEY = os.environ.get("TWENTY_API_KEY", "proxy-injected")
PREFIX = "[DEMO] "

# Productos del catálogo de Solverkey (catalogProduct).
P = {
    "centralita": "2f98dd70-6fca-4a53-a2ba-bec070700126",
    "telefono_ip": "0b21c82e-d54d-466c-bfa4-0cbfdb5c3e0e",
    "fibra": "0243c4dc-8594-44c5-a16d-14b188fdf67c",
    "router": "4215c939-c251-4201-8715-bc2cad8e2125",
    "movil": "d52eb832-b313-43b6-83d4-dd3d84f6d89f",
    "wifi": "3bffab9a-5236-43ae-bda1-4b4b3c89714b",
    "buzon": "40c369e2-274e-4ba4-b43d-d8ca1049e512",
    "m365": "20f37229-ca27-4ee8-9f8f-ab9e91475f93",
    "firewall": "1ea3df3b-217e-4942-b766-838cb987d088",
    "portatil": "2d29306c-9642-4b9c-96ac-ba004f1c2608",
    "switch": "17799919-5118-4876-8d32-f4d4ff2de24b",
    "backup": "6c339758-e968-4f28-8173-f50daa8826ea",
    "tpv": "777b66c1-3789-4f83-8088-1e494289b556",
    "impresora_tickets": "929c5b58-cb53-48d3-8f7d-fc609ec6d697",
    "hiopos": "d70e0b7a-ba37-49b8-8364-bb12e71b6f85",
}

# Categorías de tickets: configuración real, no se borran con la demo.
CATEGORIES = [
    ("Telefonía", "Centralita, extensiones, líneas fijas y móviles.", 4, 8),
    ("Conectividad", "Fibra, router, WiFi y radioenlaces.", 2, 8),
    ("Puesto de trabajo", "Ordenadores, impresoras y periféricos.", 8, 24),
    ("Correo y Microsoft 365", "Buzones, licencias, contraseñas y MFA.", 4, 24),
    ("Seguridad", "Firewall, VPN, antivirus y copias de seguridad.", 2, 8),
    ("TPV y hostelería", "HioPOS, impresoras de tickets y periféricos de venta.", 2, 8),
]

# --------------------------------------------------------------------------- datos

def demo_data(phone, first, last):
    me = {"firstName": first, "lastName": last}
    return [
        {
            "company": {"name": "Clínica Dental Sonrisas", "city": "Logroño", "domain": "clinicasonrisas.example"},
            "people": [
                {"key": "me", "name": me, "phone": phone, "job": "Gerente"},
                {"key": "marta", "name": {"firstName": "Marta", "lastName": "Ruiz"}, "email": "marta.ruiz@clinicasonrisas.example", "job": "Recepción"},
            ],
            "assets": [
                {"key": "pbx", "name": "Centralita Meetip clínica", "alias": "centralita", "product": "centralita", "telcoType": "FIXED", "fixedModality": "MEETIP", "pbxCode": "MTP-DEMO-0101", "ddis": "941000101, 941000102", "site": "Logroño, Gran Vía 12", "description": "Centralita virtual con 6 extensiones, locución de bienvenida y desvío fuera de horario."},
                {"key": "fibra", "name": "Fibra 1 Gb clínica", "product": "fibra", "telcoType": "FIXED", "site": "Logroño, Gran Vía 12", "supplierService": "Fibra simétrica 1 Gb"},
                {"key": "router", "name": "Router de fibra clínica", "alias": "router", "product": "router", "serialNumber": "RT-DEMO-55821", "site": "Logroño, Gran Vía 12"},
                {"key": "wifi", "name": "WiFi sala de espera", "alias": "wifi pacientes", "product": "wifi", "site": "Logroño, Gran Vía 12", "description": "Punto de acceso WiFi 7 con red de invitados para pacientes."},
                {"key": "movil_me", "name": "Móvil de gerencia", "product": "movil", "telcoType": "MOBILE", "mobileNumber": phone},
                {"key": "correo", "name": "Correo profesional clínica", "product": "buzon", "domain": "clinicasonrisas.example", "quantity": 5},
            ],
            "articles": [
                {"key": "man_pbx", "type": "MANUAL", "product": "centralita", "asset": None, "name": "Centralita Meetip: guía rápida", "keywords": "centralita, extensión, desvío, buzón de voz, locución, no da tono, llamadas", "url": "https://example.com/manuales/meetip-guia-rapida.pdf", "content": MANUAL_MEETIP},
                {"key": "man_router", "type": "MANUAL", "product": "router", "name": "Router de fibra: luces, reinicio y WiFi", "keywords": "router, fibra, internet, wifi, luces, reiniciar, lento, sin conexión", "url": "https://example.com/manuales/router-fibra.pdf", "content": MANUAL_ROUTER},
                {"key": "sol_cortes", "type": "SOLUTION", "product": "centralita", "name": "Las llamadas entrantes se cortan a los 30 segundos", "keywords": "llamadas se cortan, se corta, 30 segundos, cuelga sola", "content": "Síntoma: las llamadas entrantes se cortan a los 30 segundos justos.\nCausa habitual: el router corta la sesión de voz (SIP ALG activo).\nQué puede hacer el cliente: nada; avisar a soporte.\nQué hace el técnico: desactivar SIP ALG en el router y reiniciar los teléfonos. Suele quedar resuelto en 15 minutos en remoto."},
                {"key": "faq_horario", "type": "FAQ", "name": "¿En qué horario atiende soporte técnico?", "keywords": "horario, cuándo, atención, urgencias, fin de semana", "content": "Soporte técnico atiende de lunes a viernes de 8:00 a 20:00. Fuera de ese horario el agente de SKAI recoge la incidencia y abre el ticket; las de prioridad P1 se atienden también en fin de semana."},
                {"key": "faq_correo_movil", "type": "FAQ", "name": "¿Cómo configuro el correo en el móvil?", "keywords": "correo, móvil, configurar, outlook, iphone, android", "content": "1. Instala la app Outlook en el móvil.\n2. Pulsa «Añadir cuenta» y escribe tu dirección de correo completa.\n3. Introduce la misma contraseña que usas en el ordenador.\n4. Si pide código de verificación, apruébalo desde la app Authenticator.\nSi da error de contraseña, pide que te la restablezcamos."},
                {"key": "int_pbx", "type": "PROCEDURE", "visibility": "INTERNAL", "product": "centralita", "name": "Interno: acceso al panel Meetip de la clínica", "keywords": "panel, acceso, administrador", "content": "Solo técnicos. El acceso al panel se hace desde el gestor de contraseñas, entrada «Meetip clínica (demo)». No dar nunca al cliente."},
            ],
        },
        {
            "company": {"name": "Asesoría Rioja Gestión", "city": "Logroño", "domain": "asesoriarioja.example"},
            "people": [
                {"key": "me", "name": {"firstName": "Raúl", "lastName": "Pascual"}, "email": "raul.pascual@asesoriarioja.example", "job": "Responsable de sistemas"},
                {"key": "javier", "name": {"firstName": "Javier", "lastName": "Sáenz"}, "email": "javier.saenz@asesoriarioja.example", "job": "Socio"},
                {"key": "lucia", "name": {"firstName": "Lucía", "lastName": "Martínez"}, "email": "lucia.martinez@asesoriarioja.example", "job": "Administración"},
            ],
            "assets": [
                {"key": "m365", "name": "Microsoft 365 Business Standard", "alias": "office", "product": "m365", "quantity": 12, "description": "12 licencias con correo, Teams y OneDrive."},
                {"key": "fw", "name": "Firewall UTM oficina", "alias": "firewall", "product": "firewall", "serialNumber": "FW-DEMO-30219", "site": "Logroño, Vara de Rey 40", "description": "Firewall con VPN para teletrabajo."},
                {"key": "portatil", "name": "Portátil de Lucía", "product": "portatil", "serialNumber": "NB-DEMO-77310", "description": "Portátil de administración, Windows 11."},
                {"key": "switch", "name": "Switch de la oficina", "product": "switch", "site": "Logroño, Vara de Rey 40"},
                {"key": "backup", "name": "Copia de seguridad gestionada", "alias": "backup", "product": "backup", "description": "Copia diaria del servidor de ficheros y de los buzones."},
            ],
            "articles": [
                {"key": "proc_vpn", "type": "PROCEDURE", "product": "firewall", "name": "Conectarse a la VPN desde casa", "keywords": "vpn, teletrabajo, casa, conectar, remoto, forticlient, no conecta", "url": "https://example.com/manuales/vpn-teletrabajo.pdf", "content": PROC_VPN},
                {"key": "proc_m365", "type": "PROCEDURE", "product": "m365", "name": "Microsoft 365: restablecer contraseña y verificación en dos pasos", "keywords": "contraseña, office, microsoft, outlook, teams, bloqueado, mfa, authenticator, código", "content": PROC_M365},
                {"key": "faq_backup", "type": "FAQ", "product": "backup", "name": "¿Cómo recupero un archivo borrado?", "keywords": "recuperar, archivo, borrado, copia, backup, papelera", "content": "Primero mira en la papelera de OneDrive o del servidor (30 días). Si no está, abre un ticket diciendo el nombre del archivo, la carpeta y la fecha aproximada: lo restauramos de la copia diaria, normalmente en el día."},
            ],
        },
        {
            "company": {"name": "Restaurante El Puerto", "city": "Logroño", "domain": "elpuerto.example"},
            "people": [
                {"key": "me", "name": {"firstName": "Carlos", "lastName": "Ibáñez"}, "email": "carlos.ibanez@elpuerto.example", "job": "Propietario"},
                {"key": "ana", "name": {"firstName": "Ana", "lastName": "López"}, "email": "ana.lopez@elpuerto.example", "job": "Encargada de sala"},
            ],
            "assets": [
                {"key": "tpv", "name": "TPV HioPOS barra", "alias": "tpv", "product": "tpv", "serialNumber": "HIO-DEMO-4410", "site": "Logroño, Laurel 3"},
                {"key": "impresora", "name": "Impresora de comandas de cocina", "alias": "impresora cocina", "product": "impresora_tickets", "serialNumber": "PRN-DEMO-9921", "site": "Logroño, Laurel 3"},
                {"key": "lic", "name": "Licencia HioPOS", "product": "hiopos"},
                {"key": "fibra", "name": "Fibra 600 Mb restaurante", "product": "fibra", "telcoType": "FIXED", "site": "Logroño, Laurel 3"},
                {"key": "wifi", "name": "WiFi clientes restaurante", "alias": "wifi clientes", "product": "wifi", "site": "Logroño, Laurel 3"},
            ],
            "articles": [
                {"key": "man_impresora", "type": "MANUAL", "product": "impresora_tickets", "name": "Impresora de comandas: no imprime", "keywords": "impresora, comandas, cocina, no imprime, papel, ticket, luz roja", "url": "https://example.com/manuales/impresora-comandas.pdf", "content": MANUAL_IMPRESORA},
                {"key": "faq_wifi", "type": "FAQ", "product": "wifi", "name": "¿Cómo cambio la contraseña del WiFi de clientes?", "keywords": "wifi, contraseña, clave, clientes, invitados", "content": "La clave del WiFi de clientes se cambia desde soporte por seguridad. Abre un ticket indicando la clave nueva que quieres (mínimo 8 caracteres) y la cambiamos en remoto en el día."},
                {"key": "aviso_fibra", "type": "KNOWN_ISSUE", "product": "fibra", "name": "Corte de fibra del operador en la zona de Laurel", "keywords": "sin internet, fibra, corte, caída", "content": "El operador tiene un corte de fibra en la zona de la calle Laurel desde esta mañana. Previsión de solución: hoy a las 18:00. No hace falta abrir ticket; mientras tanto el TPV funciona sin conexión y sincroniza al volver la línea."},
            ],
        },
    ]


MANUAL_MEETIP = """Centralita Meetip: guía rápida

Desvío de llamadas
Para desviar todas las llamadas de tu extensión a un móvil: descuelga y marca *21* seguido del número y #. Para quitarlo, marca #21#. El desvío fuera de horario de la clínica lo configura soporte.

No da tono / el teléfono no funciona
1. Comprueba que la pantalla del teléfono está encendida. Si está apagada, revisa el cable de red y el alimentador.
2. Si la pantalla dice «Sin registro» o «No service», desenchufa el teléfono 10 segundos y vuelve a enchufarlo.
3. Si siguen sin dar tono todos los teléfonos a la vez, revisa que haya internet en la oficina: si no hay, el problema es la fibra.
4. Si solo falla un teléfono tras reiniciarlo, abre un ticket indicando la extensión.

Buzón de voz
Marca *98 desde tu extensión. El PIN inicial es el número de la extensión. Para escuchar los mensajes pulsa 1; para borrar, 7.

Locución de bienvenida
La locución y los horarios los cambia soporte. Pide el cambio por ticket con el texto nuevo y desde qué día debe sonar.

No entran llamadas
Si los teléfonos dan tono pero no entran llamadas de fuera, comprueba que no haya un desvío activado (*21*). Si no lo hay, es una incidencia de línea: abre un ticket con la hora de la última llamada recibida."""

MANUAL_ROUTER = """Router de fibra: luces, reinicio y WiFi

Luces del router
- PON fija en verde: la fibra llega bien.
- LOS en rojo: no llega señal de fibra. Revisa que el latiguillo verde no esté doblado; si sigue en rojo, es una avería de línea.
- Internet apagada: hay fibra pero no conexión. Reinicia el router.

Reinicio
Apaga el router con el botón trasero, espera 30 segundos y enciéndelo. Tarda unos 3 minutos en volver a tener internet. No pulses el botón RESET: borra la configuración.

WiFi lento
1. Comprueba si va lento por cable: si por cable va bien, el problema es el WiFi.
2. Acércate al punto de acceso o usa la red de 5 GHz.
3. Si va lento también por cable, reinicia el router y haz un test de velocidad. Si no mejora, abre un ticket con el resultado del test.

Cambiar la clave del WiFi
Por seguridad lo hace soporte en remoto. Pídelo por ticket."""

PROC_VPN = """Conectarse a la VPN desde casa

Requisitos
Tener instalado FortiClient VPN y tu usuario de la oficina.

Conectar
1. Abre FortiClient y elige la conexión «Oficina».
2. Escribe tu usuario y contraseña de Windows de la oficina.
3. Aprueba el aviso en la app Authenticator del móvil.

No conecta / se queda en 40%
1. Comprueba que tienes internet en casa abriendo cualquier web.
2. Cierra FortiClient del todo y vuelve a abrirlo.
3. Si da «credenciales incorrectas», tu contraseña puede haber caducado: cámbiala desde un ordenador de la oficina o pide que te la restablezcamos.
4. Si se queda en 40%, suele ser la red de casa (algunos routers bloquean la VPN). Prueba compartiendo datos desde el móvil.
5. Si nada funciona, abre un ticket con la hora y el mensaje de error."""

PROC_M365 = """Microsoft 365: restablecer contraseña y verificación en dos pasos

He olvidado la contraseña
1. Ve a la pantalla de inicio de sesión y pulsa «¿Olvidó su contraseña?».
2. Sigue los pasos con el código que llega al móvil.
3. Si no tienes acceso al móvil registrado, soporte la restablece: abre un ticket.

Me pide un código y no me llega
Abre la app Microsoft Authenticator en el móvil y aprueba el aviso. Si cambiaste de móvil, soporte tiene que volver a registrar la verificación: abre un ticket.

Cuenta bloqueada
Tras varios intentos fallidos la cuenta se bloquea 15 minutos. Espera y vuelve a intentarlo; si sigue bloqueada, abre un ticket."""

MANUAL_IMPRESORA = """Impresora de comandas: no imprime

Luz roja o parpadeando
1. Abre la tapa y comprueba que hay papel y que el rollo está con el papel saliendo por debajo.
2. Cierra la tapa hasta oír el clic.
3. Si sigue la luz roja, apaga y enciende la impresora.

No sale nada pero la luz está verde
1. Comprueba en el TPV que la comanda se ha enviado (icono de cocina en verde).
2. Revisa el cable de red de la impresora.
3. Apaga la impresora, espera 10 segundos y enciéndela: imprime una hoja de prueba con la dirección IP.
4. Si la hoja de prueba sale pero las comandas no, reinicia el TPV.
5. Si no sale ni la hoja de prueba, abre un ticket: puede ser el cabezal.

Imprime en blanco
El rollo está al revés: el papel térmico solo imprime por una cara."""


def tickets(phone_owner_key="me"):
    """Tickets por cuenta (índice), en todos los estados. notify=False salvo indicación."""
    return [
        # Clínica
        (0, {"name": "Las llamadas entrantes se cortan a los 30 segundos", "description": "Desde el lunes las llamadas de pacientes se cortan solas a los 30 segundos.", "ticketType": "INCIDENT", "urgency": "HIGH", "impact": "HIGH", "channel": "PHONE", "asset": "pbx", "requester": "marta", "category": "Telefonía", "kb": "sol_cortes",
             "followups": [("CUSTOMER_MESSAGE", "CUSTOMER", "Pasa con todas las llamadas entrantes, las salientes van bien."), ("INTERNAL_NOTE", "AGENT", "SIP ALG activo en el router tras la actualización del operador."), ("SOLUTION", "AGENT", "Hemos desactivado una función del router (SIP ALG) que cortaba la voz y reiniciado los teléfonos. Las llamadas ya no se cortan.")],
             "final": {"status": "CLOSED", "satisfaction": 5, "satisfactionComment": "Rapidísimos, gracias."}}),
        (0, {"name": "El WiFi de la sala de espera va muy lento", "description": "Los pacientes se quejan de que el WiFi de la sala de espera no carga.", "ticketType": "INCIDENT", "urgency": "MEDIUM", "impact": "MEDIUM", "channel": "WHATSAPP", "asset": "wifi", "requester": "me", "category": "Conectividad",
             "followups": [("PUBLIC_REPLY", "AGENT", "Estamos revisando el punto de acceso en remoto; te decimos algo en un rato.")], "final": {"status": "IN_PROGRESS"}}),
        (0, {"name": "Alta de una extensión nueva para la recepción", "description": "Necesitamos una segunda extensión en recepción a partir del día 1.", "ticketType": "REQUEST", "urgency": "LOW", "impact": "LOW", "channel": "EMAIL", "asset": "pbx", "requester": "marta", "category": "Telefonía",
             "followups": [("PUBLIC_REPLY", "AGENT", "¿Nos confirmas el nombre que debe aparecer en la pantalla de la nueva extensión?")], "final": {"status": "WAITING_CUSTOMER"}}),
        # Asesoría
        (1, {"name": "No puedo conectarme a la VPN desde casa", "description": "FortiClient se queda en 40% y no conecta.", "ticketType": "INCIDENT", "urgency": "HIGH", "impact": "LOW", "channel": "PHONE", "asset": "fw", "requester": "javier", "category": "Seguridad", "final": {}}),
        (1, {"name": "Restablecer la contraseña de Microsoft 365", "description": "Lucía ha cambiado de móvil y no puede aprobar el inicio de sesión.", "ticketType": "REQUEST", "urgency": "MEDIUM", "impact": "LOW", "channel": "SKAI", "asset": "m365", "requester": "lucia", "category": "Correo y Microsoft 365", "kb": "proc_m365",
             "followups": [("SOLUTION", "AGENT", "Hemos vuelto a registrar la verificación en dos pasos en el móvil nuevo de Lucía y restablecido su contraseña.")], "final": {"status": "CLOSED", "satisfaction": 4}}),
        (1, {"name": "El portátil no arranca tras la actualización", "description": "Pantalla azul al encender desde la actualización de anoche.", "ticketType": "INCIDENT", "urgency": "HIGH", "impact": "LOW", "channel": "PHONE", "asset": "portatil", "requester": "lucia", "category": "Puesto de trabajo",
             "followups": [("INTERNAL_NOTE", "AGENT", "Desinstalada la actualización KB desde el entorno de recuperación."), ("SOLUTION", "AGENT", "Hemos deshecho la actualización de Windows que impedía arrancar y la hemos bloqueado hasta que Microsoft publique la corrección.")], "final": {}}),
        (1, {"name": "Recuperar una carpeta borrada del servidor", "description": "Se borró la carpeta «Clientes 2026/Trimestre 3».", "ticketType": "REQUEST", "urgency": "MEDIUM", "impact": "MEDIUM", "channel": "WHATSAPP", "asset": "backup", "requester": "me", "category": "Seguridad", "final": {"status": "ASSIGNED", "assignee": True}}),
        # Restaurante
        (2, {"name": "La impresora de cocina no imprime las comandas", "description": "Viernes noche: las comandas no salen en cocina.", "ticketType": "INCIDENT", "urgency": "CRITICAL", "impact": "HIGH", "channel": "PHONE", "asset": "impresora", "requester": "ana", "category": "TPV y hostelería",
             "followups": [("SOLUTION", "AGENT", "El rollo de papel estaba colocado al revés. Lo hemos recolocado con Ana por teléfono e imprime correctamente.")], "final": {}}),
        (2, {"name": "Cambiar la clave del WiFi de clientes", "description": "Queremos cambiar la clave del WiFi de clientes por la temporada.", "ticketType": "REQUEST", "urgency": "LOW", "impact": "LOW", "channel": "WHATSAPP", "asset": "wifi", "requester": "me", "category": "Conectividad", "final": {"status": "WAITING_THIRD_PARTY"}}),
    ]


# --------------------------------------------------------------------------- API

def api(method, path, body=None, query=None):
    url = f"{URL}/rest/{path}"
    if query:
        url += "?" + urllib.parse.urlencode(query, safe='', quote_via=urllib.parse.quote)
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(url, data=data, method=method, headers={"Authorization": f"Bearer {KEY}", "Content-Type": "application/json"})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                raw = r.read()
                return json.loads(raw) if raw else {}
        except urllib.error.HTTPError as e:
            detail = e.read().decode(errors="replace")[:400]
            if e.code == 429 or e.code >= 500:
                time.sleep(2 * (attempt + 1))
                continue
            raise SystemExit(f"{method} {path} → {e.code}: {detail}")
    raise SystemExit(f"{method} {path}: sin respuesta")


def create(plural, body):
    d = api("POST", plural, body)["data"]
    return next(iter(d.values()))


def find(plural, filt, limit=200):
    d = api("GET", plural, query={"filter": filt, "limit": limit})["data"]
    return next(iter(d.values()))


def phone_fields(phone):
    digits = "".join(c for c in phone if c.isdigit())
    if digits.startswith("34") and len(digits) == 11:
        digits = digits[2:]
    return {"primaryPhoneNumber": digits, "primaryPhoneCountryCode": "ES", "primaryPhoneCallingCode": "+34"}


def wait_reference(ticket_id):
    for _ in range(20):
        t = api("GET", f"tickets/{ticket_id}")["data"]
        t = next(iter(t.values()))
        if t.get("reference"):
            return t
        time.sleep(1.5)
    return t


# --------------------------------------------------------------------------- comandos

def ensure_categories():
    ids = {}
    for name, desc, resp, res in CATEGORIES:
        found = find("ticketCategories", f'name[eq]:"{name}"', 1)
        ids[name] = found[0]["id"] if found else create("ticketCategories", {"name": name, "description": desc, "responseHours": resp, "resolutionHours": res})["id"]
    return ids


def cmd_crear(args):
    if find("companies", f'name[like]:"{PREFIX}%"', 1):
        raise SystemExit("Ya hay cuentas [DEMO]. Ejecuta primero: python3 scripts/demo.py borrar")
    members = api("GET", "workspaceMembers", query={"limit": 1})["data"]["workspaceMembers"]
    assignee = members[0]["id"] if members else None
    cats = ensure_categories()
    data = demo_data(args.telefono, args.nombre, args.apellidos)
    ctx = []
    for acc in data:
        c = acc["company"]
        company = create("companies", {"name": PREFIX + c["name"], "domainName": {"primaryLinkUrl": f"https://{c['domain']}"}, "address": {"addressCity": c["city"], "addressCountry": "Spain"}})
        people, assets, arts = {}, {}, {}
        for p in acc["people"]:
            body = {"name": p["name"], "companyId": company["id"], "jobTitle": p.get("job", "")}
            if p.get("phone"):
                body["phones"] = phone_fields(p["phone"])
            if p.get("email"):
                body["emails"] = {"primaryEmail": p["email"]}
            people[p["key"]] = create("people", body)["id"]
        for a in acc["assets"]:
            body = {k: v for k, v in a.items() if k not in ("key", "product")}
            body.update({"companyId": company["id"], "productId": P[a["product"]], "assetType": "SERVICE" if a["product"] in ("centralita", "fibra", "movil", "buzon", "m365", "backup", "hiopos") else "PRODUCT", "startDate": "2025-03-01"})
            assets[a["key"]] = create("assets", body)["id"]
        for k in acc["articles"]:
            body = {"name": k["name"], "articleType": k["type"], "content": k["content"], "keywords": k.get("keywords", ""), "status": "PUBLISHED", "visibility": k.get("visibility", "PUBLIC"), "companyId": company["id"]}
            if k.get("product"):
                body["productId"] = P[k["product"]]
            if k.get("url"):
                body["sourceUrl"] = {"primaryLinkUrl": k["url"], "primaryLinkLabel": "Documento original"}
            arts[k["key"]] = create("kbArticles", body)["id"]
        ctx.append({"company": company, "people": people, "assets": assets, "articles": arts})
        print(f"✓ {company['name']}: {len(people)} contactos, {len(assets)} activos, {len(arts)} artículos")

    for idx, t in tickets():
        c = ctx[idx]
        body = {"name": t["name"], "description": t["description"], "ticketType": t["ticketType"], "urgency": t["urgency"], "impact": t["impact"], "channel": t["channel"],
                "companyId": c["company"]["id"], "requesterId": c["people"][t["requester"]], "assetId": c["assets"][t["asset"]], "categoryId": cats[t["category"]], "notifyRequester": False}
        if t.get("kb"):
            body["kbArticleId"] = c["articles"][t["kb"]]
        ticket = create("tickets", body)
        for kind, source, text in t.get("followups", []):
            create("ticketFollowups", {"name": text[:60], "body": text, "kind": kind, "source": source, "ticketId": ticket["id"]})
            time.sleep(1.5)
        final = dict(t.get("final", {}))
        if final.pop("assignee", False) and assignee:
            final["assigneeId"] = assignee
        if final:
            time.sleep(1.5)
            api("PATCH", f"tickets/{ticket['id']}", final)
        ticket = wait_reference(ticket["id"])
        print(f"  {ticket.get('reference')} {ticket['name']}")

    print("\nEntorno demo listo. El teléfono", args.telefono, "está en las 3 cuentas: el agente preguntará de cuál llamas.")


def cmd_borrar(_args):
    companies = find("companies", f'name[like]:"{PREFIX}%"')
    if not companies:
        print("No hay cuentas [DEMO].")
        return
    ids = [c["id"] for c in companies]
    in_ids = ",".join(f'"{i}"' for i in ids)
    tickets_ = find("tickets", f"companyId[in]:[{in_ids}]")
    t_ids = ",".join(f'"{t["id"]}"' for t in tickets_)
    people = find("people", f"companyId[in]:[{in_ids}]")
    p_ids = ",".join(f'"{p["id"]}"' for p in people)
    tasks_ = find("tasks", f"ticketId[in]:[{t_ids}]") if t_ids else []
    k_ids = ",".join(f'"{t["id"]}"' for t in tasks_)
    groups = [
        ("taskTargets", find("taskTargets", f"taskId[in]:[{k_ids}]") if k_ids else []),
        ("taskTechnicians", find("taskTechnicians", f"taskId[in]:[{k_ids}]") if k_ids else []),
        ("tasks", tasks_),
        ("ticketFollowups", find("ticketFollowups", f"ticketId[in]:[{t_ids}]") if t_ids else []),
        ("skaiMessages", find("skaiMessages", f"or(companyId[in]:[{in_ids}]{f',ticketId[in]:[{t_ids}]' if t_ids else ''}{f',personId[in]:[{p_ids}]' if p_ids else ''})")),
        ("tickets", tickets_),
        ("kbArticles", find("kbArticles", f"companyId[in]:[{in_ids}]")),
        ("assets", find("assets", f"companyId[in]:[{in_ids}]")),
        ("people", people),
        ("companies", companies),
    ]
    for plural, rows in groups:
        for r in rows:
            api("DELETE", f"{plural}/{r['id']}", query={"soft_delete": "false"})
        print(f"✓ {plural}: {len(rows)} borrados")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    c = sub.add_parser("crear")
    c.add_argument("--telefono", required=True)
    c.add_argument("--nombre", required=True)
    c.add_argument("--apellidos", default="")
    sub.add_parser("borrar")
    args = ap.parse_args()
    {"crear": cmd_crear, "borrar": cmd_borrar}[args.cmd](args)


if __name__ == "__main__":
    sys.exit(main())
