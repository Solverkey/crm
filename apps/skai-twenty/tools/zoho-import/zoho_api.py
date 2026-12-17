"""Cliente mínimo de la API de Zoho CRM (v8) para la sincronización.

Credenciales por variables de entorno (Self Client de https://api-console.zoho.eu,
solo lectura): ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET y ZOHO_REFRESH_TOKEN.
"""
import json, os, time, urllib.error, urllib.parse, urllib.request

ACCOUNTS = os.environ.get('ZOHO_ACCOUNTS_URL', 'https://accounts.zoho.eu')
API = os.environ.get('ZOHO_API_DOMAIN', 'https://www.zohoapis.eu')
_token = {'value': None, 'at': 0.0}

# Tipos que la API de listado no devuelve o no admite en `fields`.
SKIP_TYPES = {'subform', 'multiselectlookup', 'profileimage', 'fileupload', 'imageupload'}


def token(force=False):
  if force or not _token['value'] or time.time() - _token['at'] > 50 * 60:
    data = urllib.parse.urlencode({
      'grant_type': 'refresh_token',
      'client_id': os.environ['ZOHO_CLIENT_ID'],
      'client_secret': os.environ['ZOHO_CLIENT_SECRET'],
      'refresh_token': os.environ['ZOHO_REFRESH_TOKEN'],
    }).encode()
    with urllib.request.urlopen(urllib.request.Request(ACCOUNTS + '/oauth/v2/token', data=data), timeout=60) as r:
      body = json.load(r)
    if 'access_token' not in body:
      raise RuntimeError('Zoho no ha dado token: ' + str(body.get('error')))
    _token.update(value=body['access_token'], at=time.time())
  return _token['value']


def get(path, params=None, since=None, tries=6):
  url = API + path + ('?' + urllib.parse.urlencode(params) if params else '')
  for attempt in range(tries):
    headers = {'Authorization': 'Zoho-oauthtoken ' + token()}
    if since:
      headers['If-Modified-Since'] = since
    try:
      with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=120) as r:
        raw = r.read()
        return json.loads(raw) if raw else {}
    except urllib.error.HTTPError as e:
      if e.code == 304:
        return {}
      if e.code == 401 and attempt == 0:
        token(force=True)
        continue
      if e.code == 429 or e.code >= 500:
        time.sleep(5 * (attempt + 1))
        continue
      raise RuntimeError(f'Zoho {e.code} en {path}: {e.read().decode()[:400]}')
    except (urllib.error.URLError, TimeoutError):
      time.sleep(5 * (attempt + 1))
  raise RuntimeError(f'Zoho no responde en {path}')


def fields(module):
  return get('/crm/v8/settings/fields', {'module': module}).get('fields', [])


def modified(module, since, field_defs):
  """Registros cambiados (creados o editados) desde `since`, con todos sus campos."""
  names = [f['api_name'] for f in field_defs if f.get('data_type') not in SKIP_TYPES and f['api_name'] != 'id']
  chunks = [names[i:i + 49] for i in range(0, len(names), 49)] or [[]]
  records = {}
  for chunk in chunks:
    params = {'fields': ','.join(['id'] + chunk), 'per_page': 200}
    while True:
      body = get(f'/crm/v8/{module}', params, since)
      for rec in body.get('data', []):
        records.setdefault(rec['id'], {}).update(rec)
      info = body.get('info') or {}
      if not info.get('more_records') or not info.get('next_page_token'):
        break
      params = {**params, 'page_token': info['next_page_token']}
  return records


def deleted(module, since):
  """Ids de los registros borrados desde `since` (papelera y definitivos)."""
  ids, page = [], 1
  while True:
    body = get(f'/crm/v8/{module}/deleted', {'type': 'all', 'per_page': 200, 'page': page}, since)
    ids += [d['id'] for d in body.get('data', [])]
    if not (body.get('info') or {}).get('more_records'):
      return ids
    page += 1


def record(module, record_id):
  data = get(f'/crm/v8/{module}/{record_id}').get('data') or []
  return data[0] if data else None
