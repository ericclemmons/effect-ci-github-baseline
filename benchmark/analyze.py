import json,csv,statistics,datetime
from pathlib import Path
root=Path(__file__).parent;data=json.loads((root/'raw.json').read_text())
def dt(s):return datetime.datetime.fromisoformat(s.replace('Z','+00:00'))
def sec(a,b):return (dt(b)-dt(a)).total_seconds()
rows=[]
for rec in data['records']:
 r=rec['run'];branch=r['head_branch'];cohort='single' if 'single' in branch else 'multi' if 'multi' in branch else 'setup'
 phase='setup' if r['head_sha'].startswith('0930b8e') else 'repeat' if r['event']=='workflow_dispatch' else 'docs' if any(term in (r.get('head_commit') or {}).get('message','') for term in ['docs:', 'documentation-only reuse probe']) else 'landing' if r['event']=='push' else 'feature'
 receipts={};logs={}
 for a in rec['artifacts']:
  folder=root/'receipts'/str(r['id'])/a['name']
  for p in folder.glob('*.json'):
   if p.name.endswith('.events.jsonl'):continue
   d=json.loads(p.read_text())
   if 'mode' in d:receipts[d['mode']]=d
  p=folder/'effect.stdout'
  if p.exists():logs['effect']=json.loads(p.read_text()).get('logs',[])
 for mode,names in [('native-four',['lint','typecheck','test','build']),('native-one',['native-one']),('effect-force',['effect-force']),('effect',['effect'])]:
  jobs=[j for j in rec['jobs'] if j['name'] in names]
  complete=len(jobs)==len(names) and all(j['status']=='completed' for j in jobs)
  success=complete and all(j['conclusion']=='success' for j in jobs)
  times=[receipts[n]['elapsedMs']/1000 for n in names if n in receipts]
  hitmessages=[l.get('message','') for l in logs.get('effect',[]) if 'cache hit, replaying' in l.get('message','')]
  misses=[l.get('message','') for l in logs.get('effect',[]) if 'cache miss' in l.get('message','')]
  row={'run_id':r['id'],'sha':r['head_sha'],'branch':branch,'event':r['event'],'cohort':cohort,'phase':phase,'mode':mode,'complete':complete,'success':success,'jobs':len(jobs),'job_seconds':sum(sec(j['started_at'],j['completed_at']) for j in jobs) if complete else None,'feedback_seconds':sec(r['created_at'],max(j['completed_at'] for j in jobs)) if complete else None,'execution_seconds':max(times) if len(times)==len(names) else None,'summed_execution_seconds':sum(times) if len(times)==len(names) else None,'task_cache_hits':len(hitmessages) if mode=='effect' and mode in logs else None,'task_cache_misses':len(misses) if mode=='effect' and mode in logs else None,'cache_messages':json.dumps(logs.get('effect',[])) if mode=='effect' else '', 'url':r['html_url']};rows.append(row)
with (root/'paired-runs.csv').open('w') as f:w=csv.DictWriter(f,fieldnames=rows[0]);w.writeheader();w.writerows(rows)
summary=[]
for cohort in ['single','multi']:
 for mode in ['native-four','native-one','effect-force','effect']:
  group=[r for r in rows if r['cohort']==cohort and r['mode']==mode and r['phase'] in ['feature','landing'] and r['success'] and r['execution_seconds'] is not None]
  if not group:continue
  summary.append({'cohort':cohort,'mode':mode,'samples':len(group),'total_job_seconds':sum(r['job_seconds'] for r in group),'mean_job_seconds':statistics.mean(r['job_seconds'] for r in group),'median_feedback_seconds':statistics.median(r['feedback_seconds'] for r in group),'median_execution_seconds':statistics.median(r['execution_seconds'] for r in group),'cache_hits':sum(r['task_cache_hits'] or 0 for r in group),'cache_misses':sum(r['task_cache_misses'] or 0 for r in group)})
(root/'summary.json').write_text(json.dumps(summary,indent=2)+'\n')
print(json.dumps(summary,indent=2));print('incomplete',sum(not r['complete'] for r in rows),'missing receipts',sum(r['execution_seconds'] is None for r in rows))
print('Reuse probes:')
for r in rows:
 if r['phase'] in ['repeat','docs'] and r['mode']=='effect':print({k:r[k] for k in ['cohort','phase','run_id','complete','execution_seconds','task_cache_hits','task_cache_misses']})
