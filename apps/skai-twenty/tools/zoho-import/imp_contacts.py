from imp import *
from load import load,fields
from collections import defaultdict
R=load('Contacts'); F=fields('Contacts')
comp=zmap('companies')
existing=all_records('people')
byz={p['zohoId']:p['id'] for p in existing if p.get('zohoId')}
ex_email={((p.get('emails') or {}).get('primaryEmail') or '').lower():p for p in existing if not p.get('zohoId') and (p.get('emails') or {}).get('primaryEmail')}
used_emails={((p.get('emails') or {}).get('primaryEmail') or '').lower() for p in existing if p.get('zohoId') is None}
# primary email holder per email
groups=defaultdict(list)
for z,r in R.items():
  e=(r.get('Email') or '').strip().lower()
  if e: groups[e].append(z)
holder={e:([z for z in zs if z in byz] or zs)[0] for e,zs in groups.items()}
USED={'First_Name','Last_Name','Full_Name','Email','Phone','Mobile','Other_Phone','Cargo','Title','Account_Name','Empresa_Grupo'}
rows=[]; matched=[]
for z,r in R.items():
  e=(r.get('Email') or '').strip().lower()
  ex=extra(r,F,USED)
  def add(t):
    global ex; ex=(ex+'\n' if ex else '')+t
  job=s(r.get('Cargo')) or s(r.get('Title'))
  if s(r.get('Cargo')) and s(r.get('Title')) and s(r['Cargo'])!=s(r['Title']): add('Título: '+s(r['Title']))
  ph=[r.get('Phone'),r.get('Mobile'),r.get('Other_Phone')]
  for v in ph:
    if v and not phones(v): add('Teléfono: '+str(v))
  eg=r.get('Empresa_Grupo') or []
  if len(eg)>1: add('Empresa Grupo: '+', '.join(eg))
  em=None
  if e:
    if holder[e]==z: em={'primaryEmail':e,'additionalEmails':[]}
    else: em={'primaryEmail':'','additionalEmails':[e]}
  row=clean({'zohoId':z,'name':{'firstName':s(r.get('First_Name')) or '','lastName':s(r.get('Last_Name')) or ''},
    'emails':em,'phones':phones(*ph),'jobTitle':job,
    'companyId':comp.get((r.get('Account_Name') or {}).get('id')),
    'companyGroup':group(eg),'createdAt':dt(r.get('Created_Time')),'zohoData':ex})
  if z in byz: row['id']=byz[z]
  elif e and e in ex_email and holder[e]==z:
    p=ex_email.pop(e); matched.append(e)
    # existing (demo) record: only attach Zoho id/data, keep its own values
    row={'id':p['id'],'zohoId':z,'zohoData':ex}
  rows.append(row)
# El correo principal es único en Twenty: si ya lo tiene otro contacto, pasa a
# correo adicional para que el upsert no fusione los dos contactos.
taken={((p.get('emails') or {}).get('primaryEmail') or '').lower():p['id'] for p in existing if (p.get('emails') or {}).get('primaryEmail')}
for row in rows:
  e=((row.get('emails') or {}).get('primaryEmail') or '').lower()
  owner=taken.get(e) if e else None
  if owner and owner!=row.get('id'):
    row['emails']={'primaryEmail':'','additionalEmails':[e]}
print('rows',len(rows),'matched',matched)
if '--dry' in sys.argv: print(rows[:2]); sys.exit()
res,errs=upsert('people',rows)
print('done',len(res),'errors',len(errs)); json.dump(errs,open('errs_contacts.json','w'))
