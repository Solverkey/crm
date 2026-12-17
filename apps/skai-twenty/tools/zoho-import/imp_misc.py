"""Grupos empresariales, personal, productos y posibles clientes.

Uso: python imp_misc.py groups|staff|products|leads
Lee los registros de ZOHO_EXPORT_DIR y los crea o actualiza en Twenty por zohoId.
"""
from imp import *
from load import load, fields

FREQ = {'ninguna': 'NONE', 'mensual': 'MONTHLY', 'mes': 'MONTHLY', 'trimestral': 'QUARTERLY', 'anual': 'YEARLY'}
CATEGORY = {'Ciberseguridad': 'CYBER', 'Telco': 'TELCO', 'Virtualización': 'VIRTUALIZATION', 'HioPOS': 'HIO_POS',
  'Software': 'SOFTWARE', 'ISP': 'ISP', 'Marketing': 'MARKETING', 'Redes': 'NETWORKS', 'Soporte N1': 'SUPPORT',
  'Mantenimientos': 'MAINTENANCE', 'SKAI': 'SKAI', 'Desarrollo': 'DEVELOPMENT', 'Hardware': 'HARDWARE'}
FAMILY = {'Recurrente': 'RECURRING', 'Proyecto': 'PROJECT', 'Licencia de terceros': 'THIRD_PARTY_LICENSE',
  'Hardware': 'HARDWARE', 'Mantenimiento': 'MAINTENANCE', 'Bolsa de horas': 'HOUR_PACK', 'Consultoría': 'CONSULTING',
  'Formación': 'TRAINING', 'Crédito o consumo': 'CREDIT'}
LEAD_STATUS = {'En proceso': 'CONTACTED', 'Aplazado': 'CONTACTED', 'Contactado': 'CONTACTED', 'Descartado': 'DISQUALIFIED',
  'Cualificado': 'QUALIFIED', 'Sin gestionar': 'NEW', 'Not Contacted': 'NEW'}


def run(plural, rows):
  if not rows:
    print(plural, 'sin cambios'); return
  res, errs = upsert(plural, rows, log=False)
  print(plural, 'ok', len(res), 'errores', len(errs))


def with_id(rows, existing):
  for row in rows:
    if row['zohoId'] in existing: row['id'] = existing[row['zohoId']]
  return rows


step = sys.argv[1]
if step == 'groups':
  R = load('Grupos_Empresariales')
  rows = [clean({'zohoId': z, 'name': s(r.get('Name')) or '(grupo)', 'startedOn': date(r.get('Fecha_alta')),
    'createdAt': dt(r.get('Created_Time'))}) for z, r in R.items()]
  run('businessGroups', with_id(rows, zmap('businessGroups')))

if step == 'staff':
  R = load('Personal')
  rows = [clean({'zohoId': z, 'name': s(r.get('Name')) or '(sin nombre)', 'email': s(r.get('Email')),
    'createdAt': dt(r.get('Created_Time'))}) for z, r in R.items()]
  run('staffMembers', with_id(rows, zmap('staffMembers')))

if step == 'products':
  R = load('Products')
  rows = []
  for z, r in R.items():
    rows.append(clean({'zohoId': z, 'name': s(r.get('Product_Name')) or '(producto)', 'code': s(r.get('Product_Code')),
      'category': CATEGORY.get(r.get('Product_Category')), 'family': FAMILY.get(r.get('Familia')),
      'companyGroup': group(r.get('Empresa_Grupo')),
      'billingFrequency': FREQ.get((r.get('Frecuencia_facturaci_n') or '').strip().lower()),
      'active': bool(r.get('Product_Active')), 'skipAsset': bool(r.get('No_generar_activos')),
      'description': s(r.get('Description')), 'supplier': s(r.get('Proveedor')),
      'unitPrice': money(r.get('Unit_Price')), 'createdAt': dt(r.get('Created_Time'))}))
  run('catalogProducts', with_id(rows, zmap('catalogProducts')))

if step == 'leads':
  R = load('Leads'); F = fields('Leads')
  USED = {'Full_Name', 'First_Name', 'Last_Name', 'Email', 'Mobile', 'Phone', 'Company', 'Lead_Status', 'Lead_Source',
    'Description', 'Empresa_Grupo', 'Owner'}
  rows = []
  for z, r in R.items():
    rows.append(clean({'zohoId': z, 'name': s(r.get('Full_Name')) or '(sin nombre)', 'email': s(r.get('Email')),
      'phone': s(r.get('Mobile')) or s(r.get('Phone')), 'companyName': s(r.get('Company')),
      'status': LEAD_STATUS.get(r.get('Lead_Status'), 'NEW'), 'source': s(r.get('Lead_Source')),
      'description': s(r.get('Description')), 'companyGroup': group(r.get('Empresa_Grupo')),
      'createdAt': dt(r.get('Created_Time')), 'zohoData': extra(r, F, USED)}))
  run('leads', with_id(rows, zmap('leads')))
