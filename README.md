# GitHub CI baseline

A real React/Vite app adapted from effect-ci/examples/vite-react-cloudflare.
Run `pnpm install --frozen-lockfile`, then `pnpm dev`.

## Experiment

First sample: one coding agent, three feature PRs, three pushed revisions per PR,
squash merges into main. GitHub Actions runs lint, typecheck, tests and build
on PR revisions and main pushes. Standard pnpm dependency cache enabled;
no check-result reuse, artificial sleeps or cancellation. No deployment.

Record every revision, run, attempt, job, step and merge timestamp, including
failures. Job elapsed time is not billed minutes. Run creation-to-first-job
start is a scheduling-delay proxy, not a pure queue-time measurement.
This is one real pilot, not a multi-agent speedup claim or a statistical benchmark.

Later comparisons must replay the same changes, use the same commands and account
for dependency-cache conditions and runner differences. Preserve this baseline.
