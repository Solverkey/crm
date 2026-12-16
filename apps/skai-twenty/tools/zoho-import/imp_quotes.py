from imp import *
from load import load,fields
P=load('Products')
FREQ={'ninguna':'NONE','mensual':'MONTHLY','mes':'MONTHLY','trimestral':'QUARTERLY','anual':'YEARLY'}
def freq(v): return FREQ.get((v or '').strip().lower())
# 1. two missing products
cat=zmap('catalogProducts')
new=[]
for z,r in P.items():
  if z in cat: continue
  new.append(clean({'zohoId':z,'name':r['Product_Name'],'code':s(r.get('Product_Code')),'category':'SOFTWARE' if r.get('Product_Category')=='Software' else None,
    'companyGroup':group(r.get('Empresa_Grupo')),'billingFrequency':freq(r.get('Frecuencia_facturaci_n')),'active':bool(r.get('Product_Active')),
    'skipAsset':bool(r.get('No_generar_activos')),'description':s(r.get('Description')),'unitPrice':money(r.get('Unit_Price')),'createdAt':dt(r.get('Created_Time'))}))
if new and '--lines' not in sys.argv: print('products',upsert('catalogProducts',new))
cat=zmap('catalogProducts')
# 2. quotes
Q=load('Quotes'); F=fields('Quotes')
comp=zmap('companies'); ppl=zmap('people'); opp=zmap('opportunities'); qz=zmap('quotes')
ST={'En curso':'OPEN','Cerrado ganado':'WON','Cerrado perdido':'LOST'}
USED={'Quote_Number','Subject','Deal_Name','Account_Name','Contact_Name','Quote_Stage','Valid_Till','Forma_de_pago','Precio_a_partir_del_2_a_o','Description','Empresa_Grupo'}
rows=[]
for z,r in Q.items():
  rid=lambda k,m: m.get((r.get(k) or {}).get('id'))
  row=clean({'zohoId':z,'number':s(r.get('Quote_Number')),'name':s(r.get('Subject')) or '(sin asunto)',
    'opportunityId':rid('Deal_Name',opp),'companyId':rid('Account_Name',comp),'personId':rid('Contact_Name',ppl),
    'stage':ST.get(r.get('Quote_Stage')),'validUntil':date(r.get('Valid_Till')),'paymentTerms':s(r.get('Forma_de_pago')),
    'priceFromYearTwo':money(r.get('Precio_a_partir_del_2_a_o')),
    'description':s(r.get('Description')),'companyGroup':group(r.get('Empresa_Grupo')),'createdAt':dt(r.get('Created_Time')),'zohoData':extra(r,F,USED)})
  if z in qz: row['id']=qz[z]
  rows.append(row)
print('quotes',len(rows))
if '--lines' not in sys.argv: res,errs=upsert('quotes',rows)
else: res,errs={},[]; print('quotes done',len(res),'errs',len(errs))
qz=zmap('quotes')
# 3. lines
L=load('Quoted_Items'); lz=zmap('quoteLines')
lines=[]
for z,r in L.items():
  pid=(r.get('Product_Name') or {}).get('id'); qty=num(r.get('Quantity')) or 0; lp=num(r.get('List_Price')) or 0; d=num(r.get('Discount')) or 0
  pct=round(d/(lp*qty)*100,2) if d and lp and qty else (0 if not d else None)
  desc=s(r.get('Description'))
  if d and pct is None: desc=((desc+'\n') if desc else '')+'Descuento: %s €'%d
  row=clean({'zohoId':z,'quoteId':qz.get((r.get('Parent_Id') or {}).get('id')),'name':(r.get('Product_Name') or {}).get('name') or '(línea)',
    'productId':cat.get(pid),'lineKind':'CATALOG' if cat.get(pid) else 'MANUAL','description':desc,'quantity':qty,'listPrice':money(lp),
    'discount':pct,'termMonths':num(r.get('Term_Months')),'billingStart':date(r.get('Fecha_inicio_facturaci_n')),
    'billingFrequency':freq(r.get('Frecuencia_facturaci_n')) or 'NONE','createdAt':dt(r.get('Created_Time'))})
  if z in lz: row['id']=lz[z]
  lines.append(row)
print('lines',len(lines),'no quote',sum(1 for x in lines if 'quoteId' not in x))
res,errs=upsert('quoteLines',lines); print('lines done',len(res),'errs',len(errs))
