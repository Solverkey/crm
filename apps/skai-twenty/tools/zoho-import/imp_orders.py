from imp import *
from load import load,fields
FREQ={'ninguna':'NONE','mensual':'MONTHLY','mes':'MONTHLY','trimestral':'QUARTERLY','anual':'YEARLY'}
def freq(v): return FREQ.get((v or '').strip().lower())
S=load('Sales_Orders'); F=fields('Sales_Orders')
comp=zmap('companies'); ppl=zmap('people'); opp=zmap('opportunities'); qz=zmap('quotes'); cat=zmap('catalogProducts'); staff=zmap('staffMembers')
soz=zmap('salesOrders')
ST={'Creada':'CREATED','Validado Comercial':'COMMERCIAL_VALIDATED','Aprobado':'APPROVED','Entregado y pendiente de facturar':'DELIVERED_PENDING_INVOICE','Finalizado':'FINISHED'}
USED={'SO_Number','Subject','Status','Empresa_Grupo','Due_Date','Forma_de_pago','Info_t_cnica','Info_administraci_n','Financiaci_n','URL_Compartir','Validado_comercial','Carpeta_OneDrive','Account_Name','Deal_Name','Quote_Name','Contact_Name','TOTAL_PUNTUAL_OCULTO','Tecnico_informacion'}
rows=[]
for z,r in S.items():
  rid=lambda k,m: m.get((r.get(k) or {}).get('id'))
  row=clean({'zohoId':z,'number':s(r.get('SO_Number')),'name':s(r.get('Subject')) or '(sin asunto)','status':ST.get(r.get('Status')),
    'companyGroup':group(r.get('Empresa_Grupo')),'dueDate':date(r.get('Due_Date')),'paymentTerms':s(r.get('Forma_de_pago')),
    'technicalInfo':s(r.get('Info_t_cnica')),'adminInfo':s(r.get('Info_administraci_n')),'financing':s(r.get('Financiaci_n')),
    'shareUrl':s(r.get('URL_Compartir')),'commerciallyValidated':bool(r.get('Validado_comercial')),'onedriveFolder':s(r.get('Carpeta_OneDrive')),
    'companyId':rid('Account_Name',comp),'opportunityId':rid('Deal_Name',opp),'quoteId':rid('Quote_Name',qz),'personId':rid('Contact_Name',ppl),
    'createdAt':dt(r.get('Created_Time')),'zohoData':extra(r,F,USED)})
  if z in soz: row['id']=soz[z]
  rows.append(row)
print('orders',len(rows),'unmapped status',[r.get('Status') for r in S.values() if r.get('Status') not in ST][:3])
res,errs=upsert('salesOrders',rows); print('orders done',len(res),'errs',len(errs))
soz=zmap('salesOrders')
O=load('Ordered_Items'); lz=zmap('orderLines'); lines=[]
for z,r in O.items():
  pid=(r.get('Product_Name') or {}).get('id'); qty=num(r.get('Quantity')) or 0; lp=num(r.get('List_Price')) or 0; d=num(r.get('Discount')) or 0
  pct=round(d/(lp*qty)*100,4) if d and lp and qty else 0
  row=clean({'zohoId':z,'salesOrderId':soz.get((r.get('Parent_Id') or {}).get('id')),'name':(r.get('Product_Name') or {}).get('name') or '(línea)',
    'productId':cat.get(pid),'description':s(r.get('Description')),'quantity':qty,'listPrice':money(lp),'discount':pct,
    'billingFrequency':freq(r.get('Frecuencia_facturaci_n_2')) or 'NONE','assetGenerated':bool(r.get('activo_generado')),'createdAt':dt(r.get('Created_Time'))})
  if z in lz: row['id']=lz[z]
  lines.append(row)
print('lines',len(lines),'no order',sum(1 for x in lines if 'salesOrderId' not in x))
res,errs=upsert('orderLines',lines); print('lines done',len(res),'errs',len(errs))
C=load('Comisiones'); cz=zmap('commissions'); cs=[]
for z,r in C.items():
  pn=(r.get('Persona') or {}).get('name')
  row=clean({'zohoId':z,'salesOrderId':soz.get((r.get('Parent_Id') or {}).get('id')),'name':'Comisión '+(pn or ''),'personName':pn,'percent':num(r.get('Porcentaje')),'createdAt':dt(r.get('Created_Time'))})
  if z in cz: row['id']=cz[z]
  cs.append(row)
res,errs=upsert('commissions',cs); print('commissions done',len(res),'errs',len(errs))
X=load('Sales_Orders_X_Personal'); xz=zmap('orderStaffs'); xs=[]
for z,r in X.items():
  t=r.get('T_cnico_informaci_n') or {}
  row=clean({'zohoId':z,'salesOrderId':soz.get((r.get('Ordenes_venta') or {}).get('id')),'staffMemberId':staff.get(t.get('id')),'name':t.get('name') or 'Técnico','roleOnOrder':'Técnico'})
  if z in xz: row['id']=xz[z]
  xs.append(row)
res,errs=upsert('orderStaffs',xs); print('orderStaff done',len(res),'errs',len(errs))
