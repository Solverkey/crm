from imp import *
from load import load,fields
A=load('Activos'); F=fields('Activos')
FREQ={'ninguna':'NONE','mensual':'MONTHLY','trimestral':'QUARTERLY','anual':'YEARLY'}
comp=zmap('companies'); cat=zmap('catalogProducts'); az=zmap('assets')
TYPE={'Servicio':'SERVICE','Producto':'PRODUCT'}; TEL={'Fija':'FIXED','Móvil':'MOBILE'}; MOD={'Centralita MeetIP':'MEETIP','SIP-Trunk Aire':'SIP_TRUNK_AIRE'}
M={'mobileNumber':'N_mero_m_vil','notes':'Notas','serialNumber':'N_mero_de_Serie','fixedIp':'IP_Fija','sim':'SIM','alias':'Alias','propertyUnit':'Unidad_inmobiliaria',
   'domain':'Dominio','airFile':'Expediente_aire','ontFsan':'ONT_FSAN','dualSim':'Dual_SIM','pbxCode':'C_digo_PBX','mac':'MAC','mobileBundle':'Bono_m_vil',
   'supplierService':'Servicios_proveedor','supplierTariff':'Tarifa_proveedor','renewalPeriod':'Periodo_renovaci_n','description':'Descripci_n'}
USED=set(M.values())|{'Name','Cuenta','Producto','Tipo','Fecha_1','Fecha_2','Fecha_caducidad','Autorenovable','Frecuencia_de_facturaci_n','Tipo_telco','Modalidad_fijo',
   'Empresa_Grupo','Unidades','Importe','Dado_Baja','Sede','Tiene_eSim','N_mero_canales'}
rows=[]
for z,r in A.items():
  ex=extra(r,F,USED)
  def add(t):
    global ex; ex=(ex+'\n' if ex else '')+t
  if r.get('Tipo') and r['Tipo'] not in TYPE: add('Tipo: '+str(r['Tipo']))
  ch=r.get('N_mero_canales'); chn=None
  try: chn=float(str(ch).replace(',','.')) if ch not in (None,'') else None
  except: add('Número canales: '+str(ch))
  row=clean({'zohoId':z,'name':s(r.get('Name')) or '(activo)','companyId':comp.get((r.get('Cuenta') or {}).get('id')),
    'productId':cat.get((r.get('Producto') or {}).get('id')),'assetType':TYPE.get(r.get('Tipo')),
    'startDate':date(r.get('Fecha_1')),'renewalDate':date(r.get('Fecha_2')),'expiresOn':date(r.get('Fecha_caducidad')),
    'autoRenew':bool(r.get('Autorenovable')),'billingFrequency':FREQ.get((r.get('Frecuencia_de_facturaci_n') or '').lower()),
    'telcoType':TEL.get(r.get('Tipo_telco')),'fixedModality':MOD.get(r.get('Modalidad_fijo')),'companyGroup':group(r.get('Empresa_Grupo')),
    'quantity':num(r.get('Unidades')),'amount':money(r.get('Importe')),'cancelled':bool(r.get('Dado_Baja')),
    'site':(r.get('Sede') or {}).get('name'),'hasEsim':bool(r.get('Tiene_eSim')),'channelCount':chn,
    'createdAt':dt(r.get('Created_Time')),'zohoData':ex,
    **{k:s(r.get(v)) for k,v in M.items()}})
  if z in az: row['id']=az[z]
  rows.append(row)
print('assets',len(rows))
if '--dry' in sys.argv: print(rows[:2]); sys.exit()
res,errs=upsert('assets',rows); print('assets done',len(res),'errs',len(errs))
