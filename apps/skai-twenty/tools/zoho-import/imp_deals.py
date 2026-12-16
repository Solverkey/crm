from imp import *
from load import load,fields
R=load('Deals'); F=fields('Deals')
comp=zmap('companies'); ppl=zmap('people')
existing=all_records('opportunities')
byz={p['zohoId']:p['id'] for p in existing if p.get('zohoId')}
ST={'Perfil de la cuenta':'NEW','Localización decisor/asesor':'SCREENING','Detección de necesidad':'MEETING','Elaboración de solución':'SOLUTION_DESIGN','Presentación de solución':'PROPOSAL','Negociación':'NEGOTIATION','Cerrado ganado':'CUSTOMER','Cerrado perdido':'LOST'}
USED={'Deal_Name','Amount','Closing_Date','Account_Name','Contact_Name','Stage','Probability','Next_Step','Forma_pago','Empresa_Grupo','Description','Pipeline'}
rows=[]
for z,r in R.items():
  ex=extra(r,F,USED)
  cd=date(r.get('Closing_Date'))
  row=clean({'zohoId':z,'name':s(r.get('Deal_Name')) or '(sin nombre)','amount':money(r.get('Amount')),
    'closeDate':(cd+'T00:00:00.000Z') if cd else None,
    'companyId':comp.get((r.get('Account_Name') or {}).get('id')),
    'pointOfContactId':ppl.get((r.get('Contact_Name') or {}).get('id')),
    'stage':ST.get(r.get('Stage')),'probability':num(r.get('Probability')),'nextStep':s(r.get('Next_Step')),
    'paymentTerms':s(r.get('Forma_pago')),'companyGroup':group(r.get('Empresa_Grupo')),
    'description':s(r.get('Description')),'createdAt':dt(r.get('Created_Time')),'zohoData':ex})
  if z in byz: row['id']=byz[z]
  rows.append(row)
print('rows',len(rows),'unmapped stage',[r.get('Stage') for r in R.values() if r.get('Stage') not in ST][:5])
if '--dry' in sys.argv: print(rows[:2]); sys.exit()
res,errs=upsert('opportunities',rows)
print('done',len(res),'errors',len(errs)); json.dump(errs,open('errs_deals.json','w'))
