"""Sincronización Zoho CRM → Twenty mientras dura la migración.

Se ejecuta como cron en Railway cada hora de 6 a 19 UTC en días laborables, y
solo trabaja en las horas pares de 8 a 20 de Madrid (así no depende del horario
de verano). Cada pasada:

1. Descarga de Zoho lo creado o editado desde hace dos pasadas (con margen),
   con todos los campos, y las líneas, comisiones y técnicos de los
   presupuestos y pedidos que han cambiado.
2. Lo pasa por los mismos importadores de la migración (upsert por zohoId).
3. Quita las líneas que ya no están en Zoho de esos presupuestos y pedidos.
4. Manda a la papelera de Twenty lo que se ha borrado en Zoho.
5. Borra las líneas y activos que la automatización de Twenty genera al crear
   un pedido con presupuesto (ya vienen de Zoho).
6. Asigna los propietarios.

Variables: ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_REFRESH_TOKEN, TWENTY_API_KEY
y, opcionales, TWENTY_URL, SYNC_FORCE=1 (fuera de horario), SYNC_SINCE (ISO).
"""
import json, os, subprocess, sys, tempfile, time
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import zoho_api as Z  # noqa: E402
from imp import all_records, by_filter, in_filter, soft_delete  # noqa: E402

MADRID = ZoneInfo('Europe/Madrid')
SLOTS = (8, 10, 12, 14, 16, 18, 20)

# Módulo de Zoho → objeto de Twenty y paso de importación, en orden de dependencias.
MODULES = [
  ('Grupos_Empresariales', 'businessGroups', ['imp_misc.py', 'groups']),
  ('Personal', 'staffMembers', ['imp_misc.py', 'staff']),
  ('Products', 'catalogProducts', ['imp_misc.py', 'products']),
  ('Accounts', 'companies', ['imp_accounts.py']),
  ('Contacts', 'people', ['imp_contacts.py']),
  ('Leads', 'leads', ['imp_misc.py', 'leads']),
  ('Deals', 'opportunities', ['imp_deals.py']),
  ('Quotes', 'quotes', ['imp_quotes.py']),
  ('Sales_Orders', 'salesOrders', ['imp_orders.py']),
  ('Activos', 'assets', ['imp_assets.py']),
  ('Sedes', 'sites', ['imp_activities.py', 'sites']),
  ('Hitos_de_facturaci_n', 'billingMilestones', ['imp_activities.py', 'milestones']),
  ('Tasks', 'tasks', ['imp_activities.py', 'tasks']),
  ('Calls', 'callLogs', ['imp_activities.py', 'calls']),
  ('Events', 'meetings', ['imp_activities.py', 'events']),
]
# Líneas de presupuestos y pedidos: (módulo padre, campo en Zoho, «módulo» exportado, objeto, campo padre en Twenty)
CHILDREN = [
  ('Quotes', 'Quoted_Items', 'Quoted_Items', 'quoteLines', 'quoteId'),
  ('Sales_Orders', 'Ordered_Items', 'Ordered_Items', 'orderLines', 'salesOrderId'),
  ('Sales_Orders', 'Comisiones', 'Comisiones', 'commissions', 'salesOrderId'),
  ('Sales_Orders', 'Tecnico_informacion', 'Sales_Orders_X_Personal', 'orderStaffs', 'salesOrderId'),
]


def log(*args):
  print(datetime.now(timezone.utc).strftime('%H:%M:%S'), *args, flush=True)


def is_slot(t):
  return t.weekday() < 5 and t.hour in SLOTS


def since_for(now):
  """Desde la penúltima pasada programada, con 30 min de margen: si una pasada
  falla, la siguiente recoge sus cambios."""
  t = now.astimezone(MADRID).replace(minute=0, second=0, microsecond=0)
  found = 0
  while found < 2:
    t -= timedelta(hours=1)
    if is_slot(t):
      found += 1
  return t - timedelta(minutes=30)


def write(base, module, records):
  os.makedirs(f'{base}/data/{module}', exist_ok=True)
  with open(f'{base}/data/{module}/c0_p001.json', 'w') as f:
    json.dump({'data': list(records)}, f, ensure_ascii=False)


def child_rows(parent_module, field, parent_id, rec):
  rows = []
  for item in rec.get(field) or []:
    if not isinstance(item, dict) or not item.get('id'):
      continue
    if field == 'Tecnico_informacion':
      rows.append({'id': item['id'], 'Ordenes_venta': {'id': parent_id}, 'T_cnico_informaci_n': item.get('T_cnico_informaci_n')})
    else:
      rows.append({**item, 'Parent_Id': {'id': parent_id}})
  return rows


def main():
  now = datetime.now(timezone.utc)
  if not os.environ.get('SYNC_FORCE') and not is_slot(now.astimezone(MADRID)):
    log('Fuera de horario (laborables, horas pares de 8 a 20 en Madrid): no hago nada.')
    return 0
  since = datetime.fromisoformat(os.environ['SYNC_SINCE']) if os.environ.get('SYNC_SINCE') else since_for(now)
  since_h = since.astimezone(MADRID).isoformat(timespec='seconds')
  log('Cambios en Zoho desde', since_h)

  base = tempfile.mkdtemp(prefix='zoho-sync-')
  env = {**os.environ, 'ZOHO_EXPORT_DIR': base, 'PYTHONUNBUFFERED': '1'}
  os.makedirs(f'{base}/fields', exist_ok=True)
  changed, gone, children, failures = {}, {}, {}, []

  # 1. Descarga
  for module, plural, _ in MODULES:
    try:
      defs = Z.fields(module)
      with open(f'{base}/fields/{module}.json', 'w') as f:
        json.dump({'fields': defs}, f, ensure_ascii=False)
      recs = Z.modified(module, since_h, defs)
      gone[module] = Z.deleted(module, since_h)
    except Exception as e:  # un módulo que falla no para los demás
      failures.append(f'{module}: {e}'); log('ERROR', module, e); continue
    changed[module] = recs
    if recs:
      write(base, module, recs.values())
    log(f'{module}: {len(recs)} cambiados, {len(gone[module])} borrados')

  for parent, field, export, plural, _ in CHILDREN:
    rows, ids = [], {}
    for pid in changed.get(parent, {}):
      try:
        rec = Z.record(parent, pid)
      except Exception as e:
        failures.append(f'{parent} {pid}: {e}'); continue
      got = child_rows(parent, field, pid, rec or {})
      rows += got; ids[pid] = {r['id'] for r in got}
    children[(parent, plural)] = ids
    if rows:
      write(base, export, rows)
    if ids:
      log(f'{export}: {len(rows)} líneas de {len(ids)} {parent}')

  # 2. Importación
  run_start = datetime.now(timezone.utc)
  # Lo de Zoho conserva su fecha de creación de Zoho: para saber qué pedidos y
  # líneas son nuevos en esta pasada se compara con lo que había antes.
  known = {pl: {r['id'] for r in all_records(pl)} for pl in ('salesOrders', 'orderLines')} if changed.get('Sales_Orders') else {}
  for module, plural, cmd in MODULES:
    if not changed.get(module):
      continue
    log('Importando', module, '→', plural)
    p = subprocess.run([sys.executable, os.path.join(HERE, cmd[0]), *cmd[1:]], cwd=base, env=env,
                       capture_output=True, text=True)
    for line in (p.stdout + p.stderr).strip().splitlines()[-12:]:
      print('   ', line[:300], flush=True)
    if p.returncode != 0:
      failures.append(f'importar {module} (código {p.returncode})')

  # 3. Líneas que ya no están en Zoho
  for (parent, plural), ids in children.items():
    if not ids:
      continue
    parent_plural = dict((m, pl) for m, pl, _ in MODULES)[parent]
    parents = {r['zohoId']: r['id'] for r in by_filter(parent_plural, in_filter('zohoId', list(ids)))}
    field = [c[4] for c in CHILDREN if c[3] == plural][0]
    stale = []
    for zid, tid in parents.items():
      for line in by_filter(plural, f'{field}[eq]:"{tid}"'):
        if line.get('zohoId') and line['zohoId'] not in ids[zid]:
          stale.append(line['id'])
    if stale:
      log(f'{plural}: {soft_delete(plural, stale)} líneas quitadas en Zoho → papelera')

  # 4. Borrados
  for module, plural, _ in MODULES:
    ids = gone.get(module) or []
    if not ids:
      continue
    found = [r['id'] for r in by_filter(plural, in_filter('zohoId', ids))]
    if found:
      log(f'{plural}: {soft_delete(plural, found)} borrados en Zoho → papelera')
      for parent, _, _, child_plural, field in CHILDREN:
        if parent == module:
          lines = [r['id'] for tid in found for r in by_filter(child_plural, f'{field}[eq]:"{tid}"')]
          if lines:
            soft_delete(child_plural, lines)

  # 5. Duplicados de la automatización de pedidos de Twenty
  if changed.get('Sales_Orders'):
    time.sleep(60)
    cleanup_autogenerated(run_start, known)

  # 6. Propietarios
  p = subprocess.run([sys.executable, os.path.join(HERE, 'assign_owners.py')], cwd=base, env=env,
                     capture_output=True, text=True)
  for line in (p.stdout + p.stderr).strip().splitlines()[-8:]:
    print('   ', line[:300], flush=True)

  if failures:
    log('Terminado con errores:', *failures, sep='\n  ')
    return 1
  log('Terminado sin errores.')
  return 0


def cleanup_autogenerated(run_start, known):
  """Al crear un pedido con presupuesto, una automatización de Twenty copia las
  líneas del presupuesto y crea activos. Con Zoho como origen sobran: se borran
  las líneas y activos sin zohoId creados durante esta pasada en los pedidos de
  Zoho nuevos o con líneas nuevas."""
  after = run_start.strftime('%Y-%m-%dT%H:%M:%S.000Z')
  zoho_orders = {o['id'] for o in all_records('salesOrders') if o.get('zohoId') and o['id'] not in known['salesOrders']}
  zoho_orders |= {l['salesOrderId'] for l in all_records('orderLines')
                  if l.get('zohoId') and l['id'] not in known['orderLines'] and l.get('salesOrderId')}
  if not zoho_orders:
    return
  # Lo generado por Twenty no tiene zohoId (vacío o nulo).
  recent = lambda plural: [r for r in by_filter(plural, f'createdAt[gte]:"{after}"') if not r.get('zohoId')]
  lines = [l for l in recent('orderLines') if l.get('salesOrderId') in zoho_orders]
  line_ids = {l['id'] for l in lines}
  assets = [a for a in recent('assets') if a.get('salesOrderId') in zoho_orders or a.get('orderLineId') in line_ids]
  if lines:
    log(f'orderLines: {soft_delete("orderLines", [l["id"] for l in lines])} generadas por Twenty → papelera')
  if assets:
    log(f'assets: {soft_delete("assets", [a["id"] for a in assets])} generados por Twenty → papelera')


if __name__ == '__main__':
  sys.exit(main())
