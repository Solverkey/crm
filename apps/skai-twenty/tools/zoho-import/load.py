import json,glob,os,re
import os
BASE=os.environ.get('ZOHO_EXPORT_DIR',os.path.join(os.path.dirname(os.path.abspath(__file__)),'export'))
def _records(path):
  d=json.load(open(path))
  # tool-result files: {status,headers,data:{data:[...],info}} ; inline might be same
  x=d.get('data',d)
  if isinstance(x,dict) and 'data' in x: x=x['data']
  return x if isinstance(x,list) else []
def load(module):
  recs={}
  for f in sorted(glob.glob(f'{BASE}/data/{module}/c*_*.json')):
    for r in _records(f):
      recs.setdefault(r['id'],{}).update(r)
  return recs
def fields(module):
  p=f'{BASE}/fields/{module}.json'
  if not os.path.exists(p): return {}
  d=json.load(open(p)); d=d.get('data',d)
  return {f['api_name']:f for f in d['fields']}
