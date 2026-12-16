from imp import *
from load import load,fields
from datetime import datetime,timezone
NOW=datetime.now(timezone.utc).isoformat()
comp=zmap('companies'); ppl=zmap('people'); opp=zmap('opportunities'); so=zmap('salesOrders'); leads=zmap('leads')
quotes=zmap('quotes'); assets=zmap('assets')
REL={'Accounts':('companyId',comp),'Deals':('opportunityId',opp),'Sales_Orders':('salesOrderId',so),'Quotes':('quoteId',quotes),'Activos':('assetId',assets)}
def links(r):
  out={}; note=[]
  w=r.get('What_Id'); mod=r.get('$se_module')
  if isinstance(w,dict):
    if mod in REL and REL[mod][1].get(w['id']): out[REL[mod][0]]=REL[mod][1][w['id']]
    elif mod=='Contacts' and ppl.get(w['id']): out['personId']=ppl[w['id']]
    else: note.append('Relacionado con (%s): %s'%({'Leads':'Posible cliente','Campaigns':'Campaña'}.get(mod,mod),w.get('name')))
  who=r.get('Who_Id')
  if isinstance(who,dict):
    if ppl.get(who['id']): out.setdefault('personId',ppl[who['id']])
    elif leads.get(who['id']): note.append('Posible cliente: '+who.get('name',''))
    else: note.append('Contacto: '+who.get('name',''))
  return out,note
def addnote(ex,note): return '\n'.join(filter(None,[ex]+note)) or None
step=sys.argv[1]
if step=='sites':
  R=load('Sedes'); F=fields('Sedes'); z0=zmap('sites'); rows=[]
  for z,r in R.items():
    row=clean({'zohoId':z,'name':s(r.get('Name')) or '(sede)','companyId':comp.get((r.get('Cuenta') or {}).get('id')),'streetAddress':s(r.get('Domicilio')),
      'city':s(r.get('Ciudad')),'postalCode':s(r.get('CP')),'province':s(r.get('Provincia')),'createdAt':dt(r.get('Created_Time')),
      'zohoData':extra(r,F,{'Name','Cuenta','Domicilio','Ciudad','CP','Provincia'})})
    if z in z0: row['id']=z0[z]
    rows.append(row)
  print(step,upsert('sites',rows,log=False)[1][:3], len(zmap('sites')))
if step=='milestones':
  R=load('Hitos_de_facturaci_n'); F=fields('Hitos_de_facturaci_n'); z0=zmap('billingMilestones'); rows=[]
  ST={'Facturado':'INVOICED','Pte. Facturar':'PENDING'}
  for z,r in R.items():
    sid=so.get((r.get('rden_de_venta') or {}).get('id'))
    row=clean({'zohoId':z,'name':s(r.get('Name')) or '(hito)','concept':s(r.get('Momento_facturaci_n')),'companyId':comp.get((r.get('Cuenta') or {}).get('id')),
      'salesOrderId':sid,'status':ST.get(r.get('Estado')),'dueOn':date(r.get('Fecha_factura')),
      'amount':money(r.get('Total_a_facturar') if r.get('Total_a_facturar') is not None else r.get('Importe')),
      'createdAt':dt(r.get('Created_Time')),'zohoData':extra(r,F,{'Name','Momento_facturaci_n','Cuenta','rden_de_venta','Estado','Fecha_factura','Total_a_facturar'})})
    if z in z0: row['id']=z0[z]
    rows.append(row)
  print(step,upsert('billingMilestones',rows,log=False)[1][:3], len(zmap('billingMilestones')))
if step=='calls':
  R=load('Calls'); F=fields('Calls'); z0=zmap('callLogs'); rows=[]
  STC={'Completado':'COMPLETED','Programado':'PLANNED','Vencido':'MISSED','Cancelado':'MISSED'}
  for z,r in R.items():
    l,note=links(r); t=r.get('Call_Type')
    st=STC.get(r.get('Outgoing_Call_Status')) or ('MISSED' if t=='Perdido' else 'COMPLETED')
    secs=num(r.get('Call_Duration_in_seconds'))
    summ='\n\n'.join(filter(None,[s(r.get('Description')),('Resultado: '+s(r['Call_Result'])) if r.get('Call_Result') else None,('Propósito: '+s(r['Call_Purpose'])) if r.get('Call_Purpose') else None,('Agenda: '+s(r['Call_Agenda'])) if r.get('Call_Agenda') else None]))
    row=clean({'zohoId':z,'name':s(r.get('Subject')) or 'Llamada','direction':'OUTBOUND' if t=='Saliente' else 'INBOUND','status':st,
      'startedAt':dt(r.get('Call_Start_Time')),'durationMinutes':round(secs/60,1) if secs else None,'phone':s(r.get('Tel_fono')),'summary':summ or None,
      'createdAt':dt(r.get('Created_Time')),**l,
      'zohoData':addnote(extra(r,F,{'Subject','Call_Type','Outgoing_Call_Status','Call_Start_Time','Call_Duration_in_seconds','Call_Duration','Tel_fono','Description','Call_Result','Call_Purpose','Call_Agenda','What_Id','Who_Id','Scheduled_In_CRM','Reminder'}),note)})
    if z in z0: row['id']=z0[z]
    rows.append(row)
  e=upsert('callLogs',rows,log=False)[1]; print(step,len(e),e[:3], len(zmap('callLogs')))
if step=='events':
  R=load('Events'); F=fields('Events'); z0=zmap('meetings'); rows=[]
  for z,r in R.items():
    l,note=links(r); end=dt(r.get('End_DateTime'))
    parts=[p.get('name') for p in (r.get('Participants') or []) if isinstance(p,dict) and p.get('name')]
    if parts: note.append('Participantes: '+', '.join(parts))
    row=clean({'zohoId':z,'name':s(r.get('Event_Title')) or 'Reunión','startsAt':dt(r.get('Start_DateTime')),'endsAt':end,
      'status':'HELD' if end and end<NOW else 'PLANNED','location':s(r.get('Venue')) or s(r.get('Meeting_Venue__s')),'summary':s(r.get('Description')),
      'createdAt':dt(r.get('Created_Time')),**l,
      'zohoData':addnote(extra(r,F,{'Event_Title','Start_DateTime','End_DateTime','Venue','Meeting_Venue__s','Description','What_Id','Who_Id','Participants','Check_In_Status','Remind_At','Remind_Participants','Online_Meeting_External_UUID__s'}),note)})
    if z in z0: row['id']=z0[z]
    rows.append(row)
  e=upsert('meetings',rows,log=False)[1]; print(step,len(e),e[:3], len(zmap('meetings')))
if step=='tasks':
  R=load('Tasks'); F=fields('Tasks'); z0=zmap('tasks'); rows=[]; tg={}
  DAVID='09bcaa93-aa33-49f9-8857-841a4c7f963b'
  ST={'Completado':'DONE','En curso':'IN_PROGRESS'}
  for z,r in R.items():
    l,note=links(r)
    w=r.get('What_Id'); mod=r.get('$se_module')
    if isinstance(w,dict) and mod=='Leads' and leads.get(w['id']): l['leadId']=leads[w['id']]
    who=r.get('Who_Id')
    if isinstance(who,dict) and leads.get(who['id']): l.setdefault('leadId',leads[who['id']])
    tg[z]=l
    own=(r.get('Owner') or {}).get('name','')
    ex=addnote(extra(r,F,{'Subject','Description','Due_Date','Status','Closed_Time','What_Id','Who_Id','Owner','Remind_At','Send_Notification_Email'}),note)
    body='\n\n'.join(filter(None,[s(r.get('Description')),'Responsable en Zoho: '+own if own else None,('---\nDatos de Zoho:\n'+ex) if ex else None]))
    due=date(r.get('Due_Date'))
    row=clean({'zohoId':z,'title':s(r.get('Subject')) or 'Tarea','bodyV2':{'markdown':body} if body else None,
      'dueAt':(due+'T09:00:00.000Z') if due else None,'status':ST.get(r.get('Status'),'TODO'),
      'completedAt':dt(r.get('Closed_Time')) if r.get('Status')=='Completado' else None,
      'assigneeId':DAVID if own.lower().startswith('david') else None,'createdAt':dt(r.get('Created_Time'))})
    if z in z0: row['id']=z0[z]
    rows.append(row)
  res,e=upsert('tasks',rows,log=False); print(step,len(e),e[:3])
  tz=zmap('tasks')
  existing={(t['taskId']) for t in all_records('taskTargets') if t.get('taskId') in set(tz.values())}
  K={'companyId':'targetCompanyId','opportunityId':'targetOpportunityId','personId':'targetPersonId','leadId':'targetLeadId','salesOrderId':'targetSalesOrderId'}
  tts=[]
  for z,l in tg.items():
    if tz.get(z) in existing: continue
    for k,v in l.items(): tts.append({'taskId':tz[z],K[k]:v})
  print('targets',len(tts))
  if tts:
    for i in range(0,len(tts),60):
      r=call('POST','/batch/taskTargets',tts[i:i+60])
      if 'error' in r: print('TTERR',r['body'][:200])
  print(len(tz))
