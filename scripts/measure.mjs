import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { performance } from 'node:perf_hooks';
const mode = process.argv[2];
const tasks = ['lint', 'typecheck', 'test', 'build'];
if (!['native-one', 'effect', 'effect-force', ...tasks].includes(mode)) throw Error('Unknown measurement mode');
mkdirSync('.measurements/live', { recursive: true });
const run = (name, args) => new Promise(resolve => {
  const start = performance.now();
  const child = spawn('pnpm', args, { stdio: ['ignore', 'pipe', 'pipe', 'pipe'], env: { ...process.env, EFFECT_CI_EVENT_FD: '3' } });
  let events = '';
  child.stdio[3].on('data', chunk => { events += chunk; });
  let stdout = '', stderr = '';
  child.stdout.on('data', chunk => { stdout += chunk; });
  child.stderr.on('data', chunk => { stderr += chunk; });
  child.on('error', error => { stderr += String(error); });
  child.on('close', (code, signal) => {
    writeFileSync(`.measurements/live/${name}.stdout`, stdout);
    writeFileSync(`.measurements/live/${name}.events.jsonl`, events);
    writeFileSync(`.measurements/live/${name}.stderr`, stderr);
    resolve({ name, args, exitCode: code, signal, elapsedMs: performance.now() - start });
  });
});
const startedAt = new Date().toISOString(), start = performance.now();
const results = mode.startsWith('effect')
  ? [await run(mode, ['exec', 'effect-ci', 'run', ...tasks, '--local', '--format=json', '-v', ...(mode === 'effect-force' ? ['--force'] : [])])]
  : await Promise.all((mode === 'native-one' ? tasks : [mode]).map(task => run(task, ['run', task])));
const receipt = { schemaVersion: 1, mode, startedAt, finishedAt: new Date().toISOString(), elapsedMs: performance.now() - start,
  sha: process.env.GITHUB_SHA ?? null, runId: process.env.GITHUB_RUN_ID ?? null, attempt: process.env.GITHUB_RUN_ATTEMPT ?? null,
  runner: process.env.RUNNER_OS ?? process.platform, results };
writeFileSync(`.measurements/live/${mode}.json`, JSON.stringify(receipt, null, 2) + '\n');
console.log(JSON.stringify(receipt, null, 2));
if (results.some(result => result.exitCode !== 0)) process.exitCode = 1;
