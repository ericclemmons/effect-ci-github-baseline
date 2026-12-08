import json,subprocess,datetime,pathlib,concurrent.futures,zipfile,io
REPO='ericclemmons/effect-ci-github-baseline'
def api(path,binary=False):
 for attempt in range(3):
  try:
   data=subprocess.check_output(['gh','api',f'repos/{REPO}/{path}'],timeout=60);break
  except (subprocess.CalledProcessError,subprocess.TimeoutExpired):
   if attempt==2:raise
 return data if binary else json.loads(data)
def pages(path,key=None):
 rows=[];page=1
 while True:
  data=api(f'{path}{"&" if "?" in path else "?"}per_page=100&page={page}');part=data[key] if key else data;rows+=part
  if len(part)<100:return rows
  page+=1
root=pathlib.Path('.measurements/comparison');root.mkdir(exist_ok=True)
stamp=datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%dT%H%M%SZ')
runs=[r for r in pages('actions/runs','workflow_runs') if r['name']=='Matched CI comparison']
# Preserve archives by immutable artifact ID; repeat exports don't download twice.
def collect(r):
 jobs=pages(f'actions/runs/{r["id"]}/jobs?filter=all','jobs')
 artifacts=pages(f'actions/runs/{r["id"]}/artifacts','artifacts')
 for a in artifacts:
  dest=root/'artifacts'/str(a['id']);dest.mkdir(parents=True,exist_ok=True)
  if not (dest/'archive.zip').exists() and not a['expired']:
   data=api(f'actions/artifacts/{a["id"]}/zip',True);(dest/'archive.zip').write_bytes(data)
   z=zipfile.ZipFile(io.BytesIO(data))
   for name in z.namelist():
    p=pathlib.PurePosixPath(name)
    if p.is_absolute() or '..' in p.parts:raise ValueError(name)
   z.extractall(dest)
 return {'run':r,'jobs':jobs,'artifacts':artifacts}
with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:records=list(pool.map(collect,runs))
pulls=pages('pulls?state=all')
data={'collectedAt':stamp,'repository':REPO,'records':records,'pulls':pulls}
(root/f'raw-{stamp}.json').write_text(json.dumps(data,indent=2)+'\n')
(root/'latest.json').write_text(json.dumps(data,indent=2)+'\n')
print(json.dumps({'snapshot':stamp,'runs':len(records),'jobs':sum(len(r['jobs']) for r in records),'pending':[r['run']['id'] for r in records if r['run']['status']!='completed'],'failed':[r['run']['id'] for r in records if r['run']['conclusion'] not in [None,'success']]}))
