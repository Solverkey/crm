"""Asigna el propietario de Zoho a los registros importados en Twenty.

El propietario de cada registro de Zoho se busca por correo entre los miembros
del workspace de Twenty. Solo se rellena el campo si está vacío, para no pisar
cambios hechos a mano. Los propietarios que aún no son miembros se listan al
final: vuelve a lanzar el script cuando hayan entrado.

Uso: python3 assign_owners.py [--dry-run]
"""
import sys, collections
from imp import call, all_records
from load import load

# módulo de Zoho -> (objeto en plural de Twenty, campo de propietario)
TARGETS = [
  ('Accounts', 'companies', 'accountOwnerId'),
  ('Deals', 'opportunities', 'ownerId'),
  ('Tasks', 'tasks', 'assigneeId'),
  ('Quotes', 'quotes', 'ownerId'),
  ('Sales_Orders', 'salesOrders', 'ownerId'),
  ('Leads', 'leads', 'ownerId'),
  ('Events', 'meetings', 'ownerId'),
  ('Calls', 'callLogs', 'ownerId'),
]

def members():
  r = call('GET', '/workspaceMembers', q={'limit': '200'})
  return {(m.get('userEmail') or '').lower(): m['id'] for m in r['data']['workspaceMembers']}

def main(dry):
  wm = members()
  missing = collections.Counter()
  for mod, plural, field in TARGETS:
    owner = {}
    for zid, r in load(mod).items():
      o = r.get('Owner')
      if isinstance(o, dict) and o.get('email'):
        owner[zid] = (o['email'].lower(), o.get('name'))
    if not owner:
      continue
    rows, done = [], 0
    for rec in all_records(plural):
      z = rec.get('zohoId')
      if not z or z not in owner: continue
      email, name = owner[z]
      if rec.get(field):
        done += 1; continue
      if email not in wm:
        missing[(name, email)] += 1; continue
      rows.append({'id': rec['id'], field: wm[email]})
    print(f'{plural}: {len(rows)} por asignar, {done} ya tenían propietario')
    if dry or not rows: continue
    for i in range(0, len(rows), 60):
      r = call('POST', '/batch/' + plural, rows[i:i + 60], q={'upsert': 'true'})
      if 'error' in r: print('  error', r)
  if missing:
    print('\nPropietarios que aún no son miembros del workspace (registros pendientes):')
    for (name, email), n in missing.most_common():
      print(f'  {name} <{email}>: {n}')

if __name__ == '__main__':
  main('--dry-run' in sys.argv)
