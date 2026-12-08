# GitHub CI baseline

A real React/Vite app adapted from effect-ci/examples/vite-react-cloudflare.
Run `pnpm install --frozen-lockfile`, then `pnpm dev`.

## Experiment

First sample: one coding agent, three feature PRs, three feature revisions per PR plus an integration revision for PR #3,
squash merges into main. GitHub Actions runs lint, typecheck, tests and build
on PR revisions and main pushes. Standard pnpm dependency cache enabled;
no check-result reuse, artificial sleeps or cancellation. No deployment.

Record every revision, run, attempt, job, step and merge timestamp, including
failures. Job elapsed time is not billed minutes. Run creation-to-first-job
start is a scheduling-delay proxy, not a pure queue-time measurement.
This is one real pilot, not a multi-agent speedup claim or a statistical benchmark.

Later comparisons must replay the same changes, use the same commands and account
for dependency-cache conditions and runner differences. Preserve this baseline.

PR #3 needed a real merge-conflict resolution after PRs #1 and #2 landed.
Its fourth push retains both the greeting and search state/imports, reruns all
checks, and is included in the measurements.

Export raw evidence and chart-ready CSV with `python3 scripts/collect.py`.
Each collection creates a separate timestamped `.measurements/` directory.

## Using the demo

Choose a counter step of 1, 5 or 10, select a greeting language, and filter
resources by category. This documentation revision changes no application code.

## Completed CI comparison

See [the measured single-agent / multi-agent comparison](benchmark/README.md), including the plain one-job control and actual Effect CI cache results.
