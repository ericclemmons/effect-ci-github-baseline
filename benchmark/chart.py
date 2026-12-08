import json
from pathlib import Path
root=Path(__file__).parent
rows=json.loads((root/'summary.json').read_text())
labels={'native-four':'GitHub · four jobs','native-one':'GitHub · one job','effect-force':'Effect CI · reuse off','effect':'Effect CI · reuse on'}
colors={'native-four':'var(--chart-3, #eab308)','native-one':'var(--success, #059669)','effect-force':'var(--chart-4, #a855f7)','effect':'var(--chart-1, #326bea)'}
sections=[]
for cohort,title in [('single','One coding agent'),('multi','Three coding agents')]:
 group=[r for r in rows if r['cohort']==cohort];bars=''
 for r in group:
  bars+=f'''<div class="row"><div class="label"><span>{labels[r['mode']]}</span><b>{r['mean_job_seconds']:.1f} s</b></div><div class="track"><div class="bar" style="width:{r['mean_job_seconds']/80*100:.2f}%;background:{colors[r['mode']]}"></div></div></div>'''
 sections.append(f'<section><h3>{title}</h3><p class="sample">{group[0]["samples"]} paired revisions, including landings</p>{bars}</section>')
html='''<!doctype html><html><meta charset="utf-8"><title>Real GitHub and Effect CI comparison</title><style>
body{font-family:var(--font-sans, system-ui);color:var(--foreground, #171717);margin:0}h2{font-size:23px;margin:6px 0 10px;line-height:1.25}h3{font-size:17px;margin:0 0 4px}p{line-height:1.5;font-size:14px;color:var(--muted-foreground, #555)}.grid{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin:22px 0}.sample{font-size:12px;margin:0 0 20px}.row{margin:17px 0}.label{display:flex;justify-content:space-between;font-size:13px;gap:10px;margin-bottom:7px}.track{height:20px;background:var(--secondary, #eee);border-radius:4px}.bar{height:20px;border-radius:4px}.fact{background:var(--card, #f7f7f7);border-radius:var(--radius, 8px);padding:16px;font-size:14px;line-height:1.5}.foot{font-size:12px;margin-bottom:4px}@media(max-width:570px){.grid{grid-template-columns:1fr;gap:18px}}
</style><h2>Plain GitHub in one job used the least runner time.</h2><p>Average runner seconds used per feature/landing revision. <b>Lower is better.</b><br>Same source and commands in each paired run; all ran on GitHub-hosted Linux.</p><div class="grid">'''+''.join(sections)+'''</div><div class="fact"><b>Did Effect CI make developers wait less?</b><br>Median time to green: one agent — GitHub one-job <b>22s</b>, Effect CI reuse-on <b>24s</b>.<br>Three agents — GitHub one-job <b>22s</b>, Effect CI reuse-on <b>27s</b>.</div><p class="foot">Cache reuse worked: 4/4 hits on unchanged and docs-only probes. But this app’s four checks take well under a second without tracing. Warm probes sometimes finished sooner; feature-work averages favored native CI. Small pilot; not a Cloudflare-hosted comparison or a claim about coding productivity.</p><p class="foot">Measured Dec 8, 2026 · effect-ci 0.1.18 · 13 feature/landing revisions · real PRs and merges<br>Raw records, per-run receipts and CSV: github.com/ericclemmons/effect-ci-github-baseline/tree/main/benchmark</p></html>'''
(root/'comparison.html').write_text(html)
