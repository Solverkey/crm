import json,unicodedata,re,sys
objs={o['nameSingular']:o for o in json.load(open('objs_full.json'))}
def norm(s): s=unicodedata.normalize('NFKD',s or '').encode('ascii','ignore').decode().lower(); return re.sub(r'[^a-z0-9]','',s)
def show(mod,obj):
  zf=json.load(open(f'zoho/fields/{mod}.json'))['data']['fields']
  tf=[f for f in objs[obj]['fieldsList'] if f['isActive'] and (not f['isSystem'] or f['name'] in('name',))]
  bylabel={norm(f['label']):f for f in tf}
  used=set(); out=[]
  for z in zf:
    m=bylabel.get(norm(z['field_label']))
    if m: used.add(m['name'])
    out.append(f"{z['api_name']}|{z['field_label']}|{z['data_type']}{'->'+z.get('lookup',{}).get('module',{}).get('api_name','') if z['data_type']=='lookup' else ''} => {m['name']+':'+m['type'] if m else '??'}")
  print('##',mod,'->',obj); print('\n'.join(out))
  print('TW unmatched:',[(f['name'],f['label'],f['type']) for f in tf if f['name'] not in used and f['type']!='RELATION' or (f['type']=='RELATION' and f['name'] not in used and f.get('relation') and f['relation']['type']=='MANY_TO_ONE')])
show(sys.argv[1],sys.argv[2])
