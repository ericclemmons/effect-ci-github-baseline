"""Read-only export of Actions/PR evidence. Requires gh authentication."""
import csv, datetime, json, pathlib, subprocess
REPO = 'ericclemmons/effect-ci-github-baseline'
def api(path):
    return json.loads(subprocess.check_output(['gh', 'api', f'repos/{REPO}/{path}']))
def pages(path, key=None):
    result=[]
    page=1
    while True:
        data=api(f'{path}{"&" if "?" in path else "?"}per_page=100&page={page}')
        rows=data[key] if key else data
        result.extend(rows)
        if len(rows)<100: return result
        page+=1
def seconds(start,end):
    return (datetime.datetime.fromisoformat(end.replace('Z','+00:00'))-datetime.datetime.fromisoformat(start.replace('Z','+00:00'))).total_seconds() if start and end else None
stamp=datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%dT%H%M%S%fZ')
out=pathlib.Path('.measurements')/stamp
out.mkdir(parents=True)
runs=pages('actions/runs','workflow_runs')
pulls=pages('pulls?state=all')
evidence={'collectedAt':stamp,'repository':REPO,'runs':runs,'pulls':pulls,'jobs':{},'commits':{}}
rows=[]
for pr in pulls:
    evidence['commits'][str(pr['number'])]=pages(f'pulls/{pr["number"]}/commits')
for run in runs:
    for attempt in range(1,run['run_attempt']+1):
        jobs=pages(f'actions/runs/{run["id"]}/attempts/{attempt}/jobs','jobs')
        evidence['jobs'][f'{run["id"]}/{attempt}']=jobs
        for job in jobs:
            rows.append({'run_id':run['id'],'attempt':attempt,'event':run['event'],'sha':run['head_sha'],'branch':run['head_branch'],'job':job['name'],'status':job['status'],'conclusion':job['conclusion'],'run_created_at':run['created_at'],'started_at':job['started_at'],'completed_at':job['completed_at'],'job_seconds':seconds(job['started_at'],job['completed_at']),'url':job['html_url']})
(out/'raw.json').write_text(json.dumps(evidence,indent=2)+'\n')
if rows:
    with (out/'jobs.csv').open('w') as f:
        writer=csv.DictWriter(f,fieldnames=rows[0].keys());writer.writeheader();writer.writerows(rows)
print(out)
print(json.dumps({'runs':len(runs),'jobs':len(rows),'pulls':len(pulls),'merged':sum(p['merged_at'] is not None for p in pulls)}))
