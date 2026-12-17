from imp import *
from load import load,fields
import unicodedata
R=load('Accounts'); F=fields('Accounts')
grp=zmap('businessGroups'); staff=zmap('staffMembers')
existing=all_records('companies')
byz={c['zohoId']:c['id'] for c in existing if c.get('zohoId')}
def norm(x): return re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFKD',x or '').encode('ascii','ignore').decode().lower())
byname={norm(c['name']):c['id'] for c in existing if not c.get('zohoId')}
STATUS={'Prospecto':'PROSPECT','Cliente activo':'ACTIVE_CUSTOMER','Cliente inactivo':'INACTIVE_CUSTOMER','Excliente':'FORMER_CUSTOMER','Competidor':'COMPETITOR','Proveedor':'SUPPLIER','Partner':'PARTNER'}
USED={'Account_Name','Phone','Website','Annual_Revenue','Billing_Street','Billing_City','Billing_Code','Billing_State','Billing_Country','Provincia_de_facturaci_n','Pa_s_de_facturaci_n','Description','Observaciones_CRM_IR','CIF_NIF','Nombre_comercial','Correo','Correo_Facturas','Grupo_Empresarial','Gerente_de_cuenta','Estado_de_la_Relaci_n','Industry','Empresa_Grupo'}
from collections import defaultdict
def dkey(w):
  l=link(w); 
  return re.sub(r'^https?://(www\.)?','',l['primaryLinkUrl'].lower()).rstrip('/') if l else None
groups=defaultdict(list)
for z,r in R.items():
  k=dkey(r.get('Website'))
  if k: groups[k].append(z)
holder={}
for k,zs in groups.items():
  inb=[z for z in zs if z in byz]
  holder[k]=inb[0] if inb else zs[0]
rows=[]; matched=[]
for z,r in R.items():
  desc='\n\n'.join(filter(None,[s(r.get('Description')),('Observaciones CRM IR:\n'+s(r['Observaciones_CRM_IR'])) if s(r.get('Observaciones_CRM_IR')) else None])) or None
  eg=r.get('Empresa_Grupo') or []
  ex=extra(r,F,USED)
  if r.get('Phone') and not phones(r.get('Phone')): ex=(ex+'\n' if ex else '')+'Teléfono: '+str(r['Phone'])
  if r.get('Website') and holder.get(dkey(r.get('Website')))!=z: ex=(ex+'\n' if ex else '')+'Web: '+str(r['Website'])
  if len(eg)>1: ex=(ex+'\n' if ex else '')+'Empresa Grupo: '+', '.join(eg)
  row=clean({
    'zohoId':z,'name':s(r.get('Account_Name')),
    'createdAt':dt(r.get('Created_Time')),
    'domainName':link(r.get('Website')) if holder.get(dkey(r.get('Website')))==z else None,
    'phones':phones(r.get('Phone')),
    'emails':emails(r.get('Correo'),r.get('Correo_Facturas')),
    'annualRevenue':money(r.get('Annual_Revenue')),
    'address':clean({'addressStreet1':s(r.get('Billing_Street')),'addressCity':s(r.get('Billing_City')),'addressPostcode':s(r.get('Billing_Code')),
       'addressState':s(r.get('Provincia_de_facturaci_n')) or s(r.get('Billing_State')),'addressCountry':s(r.get('Pa_s_de_facturaci_n')) or s(r.get('Billing_Country'))}) or None,
    'description':desc,'taxId':s(r.get('CIF_NIF')),'tradeName':s(r.get('Nombre_comercial')),
    'industry':s(r.get('Industry')),'relationshipStatus':STATUS.get(r.get('Estado_de_la_Relaci_n')),
    'companyGroup':group(eg),
    'businessGroupId':grp.get((r.get('Grupo_Empresarial') or {}).get('id')),
    'accountManagerId':staff.get((r.get('Gerente_de_cuenta') or {}).get('id')),
    'zohoData':ex,
  })
  if z in byz: row['id']=byz[z]
  elif norm(row['name']) in byname:
    row['id']=byname.pop(norm(row['name'])); row.pop('createdAt',None); matched.append(row['name'])
  rows.append(row)
# La web (domainName) es única en Twenty: si ya la tiene otra empresa, el upsert
# fusionaría las dos. En ese caso la web se guarda solo en «Datos de Zoho».
taken={dkey((c.get('domainName') or {}).get('primaryLinkUrl')):c['id'] for c in existing if (c.get('domainName') or {}).get('primaryLinkUrl')}
for row in rows:
  d=row.get('domainName')
  owner=taken.get(dkey(d['primaryLinkUrl'])) if d else None
  if owner and owner!=row.get('id'):
    row.pop('domainName'); row['zohoData']=((row.get('zohoData') or '')+'\nWeb: '+d['primaryLinkUrl']).strip()
print('rows',len(rows),'matched existing',matched)
if '--dry' in sys.argv:
  print(json.dumps(rows[0],ensure_ascii=False,indent=0)[:1500]); sys.exit()
if "--n" in sys.argv: rows=rows[:int(sys.argv[-1])]
res,errs=upsert('companies',rows)
print('done',len(res),'errors',len(errs)); print(errs[:5])
json.dump(errs,open('errs_accounts.json','w'))
