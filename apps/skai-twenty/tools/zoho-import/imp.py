import sys,json,time,re,urllib.request,urllib.parse
import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))

B=os.environ.get('TWENTY_URL','https://twenty-production-c1f0d3b9.up.railway.app')+'/rest'
H={'Authorization':'Bearer '+os.environ.get('TWENTY_API_KEY','proxy-injected'),'Content-Type':'application/json'}
def call(m,p,body=None,q=None,tries=5):
  u=B+p+('?'+urllib.parse.urlencode(q) if q else '')
  for i in range(tries):
    r=urllib.request.Request(u,data=json.dumps(body).encode() if body is not None else None,headers=H,method=m)
    try: return json.load(urllib.request.urlopen(r,timeout=120))
    except urllib.error.HTTPError as e:
      b=e.read().decode()
      if e.code==429 or e.code>=500: time.sleep(3*(i+1)); continue
      return {'error':e.code,'body':b[:800]}
    except Exception as e: time.sleep(3*(i+1))
  return {'error':'retries'}
def all_records(plural, fields_filter=None):
  out=[]; cur=None
  while True:
    q={'limit':'200'}
    if cur: q['starting_after']=cur
    if fields_filter: q['filter']=fields_filter
    r=call('GET','/'+plural,q=q)
    rows=r['data'][plural]; out+=rows
    pi=r.get('pageInfo',{})
    if not pi.get('hasNextPage'): break
    cur=pi['endCursor']
  return out
def zmap(plural):
  return {r['zohoId']:r['id'] for r in all_records(plural) if r.get('zohoId')}
def upsert(plural, rows, size=60, log=True):
  """rows with optional 'id' -> upsert. returns list of created/updated records ids by zohoId"""
  res={}; errs=[]
  for i in range(0,len(rows),size):
    chunk=rows[i:i+size]
    r=call('POST','/batch/'+plural,chunk,q={'upsert':'true'})
    if 'error' in r:
      # fallback one by one to isolate bad rows
      for row in chunk:
        r1=call('POST','/batch/'+plural,[row],q={'upsert':'true'})
        if 'error' in r1 and 'PHONE' in r1.get('body',''):
          row2={k:v for k,v in row.items() if not (isinstance(v,dict) and 'primaryPhoneNumber' in v)}
          raw='; '.join(x['primaryPhoneNumber'] for v in row.values() if isinstance(v,dict) and 'primaryPhoneNumber' in v for x in [v])
          row2['zohoData']=((row2.get('zohoData') or '')+'\nTeléfono (no válido): '+raw).strip()
          r1=call('POST','/batch/'+plural,[row2],q={'upsert':'true'})
        if 'error' in r1:
          errs.append((row.get('zohoId'),r1['body'][:300])); print('ERR',row.get('zohoId'),r1['body'][:300],flush=True)
        else:
          for x in list(r1['data'].values())[0]: res[x.get('zohoId')]=x['id']
    else:
      for x in list(r['data'].values())[0]: res[x.get('zohoId')]=x['id']
    if log and (i//size)%10==0: print(plural,i+len(chunk),'/',len(rows),'errs',len(errs),flush=True)
  return res,errs
# ---------- value helpers
def money(v):
  if v in (None,''): return None
  try: return {'amountMicros':int(round(float(v)*1e6)),'currencyCode':'EUR'}
  except: return None
def num(v):
  try: return float(v) if v not in (None,'') else None
  except: return None
def s(v):
  if v is None: return None
  if isinstance(v,dict): return v.get('name') or v.get('display_value') or None
  if isinstance(v,list): return ', '.join(filter(None,[s(x) for x in v])) or None
  if isinstance(v,bool): return 'Sí' if v else None
  v=str(v).strip(); return v or None
def date(v):
  return v[:10] if v else None
def dt(v):
  if not v: return None
  from datetime import datetime,timezone
  try: return datetime.fromisoformat(v).astimezone(timezone.utc).strftime('%Y-%m-%dT%H:%M:%S.000Z')
  except: return None
def _one(p):
  p=re.sub(r'[^\d+]','',p)
  if not p: return []
  if p.startswith('+34'): p=p[3:]
  elif p.startswith('0034'): p=p[4:]
  elif p.startswith('+') or p.startswith('00'):
    p='+'+p.lstrip('+').lstrip('0') if p.startswith('00') else p
    return [{'primaryPhoneNumber':p,'primaryPhoneCallingCode':'','primaryPhoneCountryCode':''}] if 8<=len(p)<=16 else []
  if len(p)>9 and len(p)%9==0: return sum([_one(p[i:i+9]) for i in range(0,len(p),9)],[])
  if len(p)!=9: return []
  return [{'primaryPhoneNumber':p,'primaryPhoneCallingCode':'+34','primaryPhoneCountryCode':'ES'}]
def phone_list(v):
  if not v: return []
  out=[]
  for part in re.split(r'--|;|/|,|\||\by\b|\s-\s|\n',str(v)):
    out+=_one(part)
  return out
def phone(v):
  l=phone_list(v); return l[0] if l else None
def phones(*vals):
  ps=sum([phone_list(v) for v in vals],[])
  seen=[];out=[]
  for x in ps:
    if x['primaryPhoneNumber'] in seen: continue
    seen.append(x['primaryPhoneNumber']); out.append(x)
  if not out: return None
  first=dict(out[0]); first['additionalPhones']=[{'number':x['primaryPhoneNumber'],'callingCode':x['primaryPhoneCallingCode'],'countryCode':x['primaryPhoneCountryCode']} for x in out[1:]]
  return first
def emails(*vals):
  es=[]
  for v in vals:
    v=(v or '').strip()
    if v and '@' in v and v.lower() not in [e.lower() for e in es]: es.append(v)
  if not es: return None
  return {'primaryEmail':es[0],'additionalEmails':es[1:]}
def link(v):
  v=(v or '').strip()
  if not v: return None
  if not re.match(r'https?://',v): v='https://'+v
  return {'primaryLinkUrl':v,'primaryLinkLabel':'','secondaryLinks':[]}
GROUP={'IR Soluciones':'IR_SOLUCIONES','Solverkey':'SOLVERKEY'}
def group(v):
  if isinstance(v,list): v=v[0] if v else None
  return GROUP.get(v)
def extra(rec, F, used, skip=()):
  """Text with unmapped non-empty Zoho fields."""
  SKIP={'id','Created_Time','Modified_Time','Modified_By','Created_By','Last_Activity_Time','Change_Log_Time__s','Record_Status__s','Locked__s','$locked_for_me','Unsubscribed_Mode','Unsubscribed_Time','Last_Enriched_Time__s','Enrich_Status__s','Record_Image','Layout','Contrase_a','Usuario'}
  lines=[]
  for k,v in rec.items():
    if k in used or k in SKIP or k in skip or k.startswith('$'): continue
    f=F.get(k)
    if not f: continue
    if f['data_type'] in ('subform','formula','rollup_summary','autonumber') and k not in ('Quote_Number','SO_Number'): continue
    val=s(v)
    if val is None: continue
    lines.append(f"{f['field_label']}: {val}")
  return '\n'.join(lines) or None
def clean(d): return {k:v for k,v in d.items() if v is not None}
# ---------- GraphQL (borrado lógico: a la papelera de Twenty)
# DELETE de la API REST borra del todo; la mutación deleteX de GraphQL solo
# marca deletedAt, y el registro se puede restaurar desde la papelera.
GQL=B[:-len('/rest')]+'/graphql'
def gql(query, variables=None, tries=5):
  body=json.dumps({'query':query,'variables':variables or {}}).encode()
  for i in range(tries):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(GQL,data=body,headers=H,method='POST'),timeout=120))
    except urllib.error.HTTPError as e:
      if e.code==429 or e.code>=500: time.sleep(3*(i+1)); continue
      return {'errors':[{'message':f'{e.code} {e.read().decode()[:300]}'}]}
    except Exception: time.sleep(3*(i+1))
  return {'errors':[{'message':'retries'}]}
SINGULAR={'companies':'Company','people':'Person','leads':'Lead','opportunities':'Opportunity','quotes':'Quote',
  'salesOrders':'SalesOrder','catalogProducts':'CatalogProduct','staffMembers':'StaffMember','businessGroups':'BusinessGroup',
  'assets':'Asset','sites':'Site','billingMilestones':'BillingMilestone','tasks':'Task','callLogs':'CallLog','meetings':'Meeting',
  'quoteLines':'QuoteLine','orderLines':'OrderLine','commissions':'Commission','orderStaffs':'OrderStaff'}
def soft_delete(plural, ids):
  ids=list(ids); done=0
  name=plural[0].upper()+plural[1:]
  for i in range(0,len(ids),100):
    r=gql('mutation($f:%sFilterInput!){delete%s(filter:$f){id}}'%(SINGULAR[plural],name),{'f':{'id':{'in':ids[i:i+100]}}})
    if r.get('errors'): print('DELERR',plural,r['errors'][0].get('message','')[:300],flush=True); continue
    done+=len((r.get('data') or {}).get('delete'+name) or [])
  return done
def by_filter(plural, flt):
  return all_records(plural, fields_filter=flt)
def in_filter(field, values):
  return '%s[in]:[%s]'%(field, ','.join(json.dumps(v) for v in values))
