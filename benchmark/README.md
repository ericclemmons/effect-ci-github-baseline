# Does Effect CI help this demo?

**For this small React app, the measured results do not justify adopting Effect CI for speed.** Moving four GitHub jobs into one plain job delivered the largest savings. Effect CI's cache worked, but its overhead exceeded the saved check work during feature development.

[Download the comparison graph](comparison.png) · [Interactive-sized HTML](comparison.html)

## Comparison you can use

Runner time is the sum of job elapsed times for one revision, averaged over the cohort. Lower is better. These are seconds of occupied runners, not CPU seconds or billed minutes.

| CI configuration | One agent: runner seconds / revision | Three agents: runner seconds / revision | One agent: median time to green | Three agents: median time to green |
|---|---:|---:|---:|---:|
| Plain GitHub, four jobs | 78.25 | 77.00 | 30.5 s | 26 s |
| Plain GitHub, one job | **18.00** | **20.44** | **22 s** | **22 s** |
| Effect CI, reuse disabled | 21.00 | 21.33 | 23 s | 22 s |
| Effect CI, reuse enabled | 21.25 | 24.56 | 24 s | 27 s |

Four matched revisions in the single-agent cohort (three feature pushes + landing), nine in the multi-agent cohort (six feature pushes + three landings). Each revision ran all four configurations. Compared with the one-job native control, reuse-enabled Effect CI used 18% more runner time in the single-agent cohort and 20% more in the multi-agent cohort. These small samples are descriptive, not statistically established platform differences.

The original four-job pilot is a separate dataset. Its numbers are not mixed into this table. Comparing only that configuration with Effect CI would incorrectly credit Effect CI for savings achievable in plain GitHub Actions.

## Cache reuse is real, but this app's checks are too cheap

During feature/landing runs, the Effect CI logs show 0/16 command hits for the single-agent cohort and 3/36 for the multi-agent cohort. Whole-project lint/typecheck/build invalidate as the app changes. More agents did not make these checks independent.

Both same-SHA repeat runs and both documentation-only PRs achieved **4/4 command-cache hits**. Warm execution took 0.34–0.43 seconds, including the CLI wrapper. Native one-job checks on feature revisions took a median 0.55–0.56 seconds. Runner startup, dependency setup, cache transfer, and artifact upload dominate these very short checks. Warm probes sometimes did finish sooner with Effect CI; that narrower result should not be hidden:

| Warm probe | Native one-job execution / time to green | Effect CI execution / time to green |
|---|---:|---:|
| One agent, same SHA | 0.727 s / 19 s | 0.339 s / 18 s |
| Three agents, same SHA | 0.676 s / 18 s | 0.337 s / 23 s |
| One agent, docs-only PR | 0.634 s / 24 s | 0.406 s / 23 s |
| Three agents, docs-only PR | 0.511 s / 29 s | 0.432 s / 22 s |

These are one sample per condition, not stable latency estimates. Cache hits reduce execution time; scheduler/setup variation can still dominate end-to-end results. Feature-development averages above favor native one-job CI. Command timings are separate from end-to-end timings.

## What ran

A real public [repository](https://github.com/ericclemmons/effect-ci-github-baseline), commits, PR checks and squash merges. Feature PRs [#4](https://github.com/ericclemmons/effect-ci-github-baseline/pull/4), [#5](https://github.com/ericclemmons/effect-ci-github-baseline/pull/5), [#6](https://github.com/ericclemmons/effect-ci-github-baseline/pull/6) were authored concurrently by three independent Codex agents. They shared a checkout with disjoint file ownership; the coordinating agent split their helper/tests and UI into two meaningful pushed revisions per PR and handled GitHub operations. This is not three independent machines or three agents independently using GitHub credentials.

The coordinating agent separately implemented the same requests sequentially in [#7](https://github.com/ericclemmons/effect-ci-github-baseline/pull/7). The cohorts began at the same commit, 0930b8e, and landed into experiment/multi and experiment/single. All arms within a revision used identical source, commands, Node 24, pnpm 12.14.0, lockfile, ubuntu-latest and pnpm dependency-download cache. Effect CI was pinned to 0.1.18. One job runs four commands concurrently in both the native and Effect CI arms. Effect CI uses an authored workflow to avoid a second dependency installation.

The agents produced different implementations and test counts. We compare CI configurations on the same revision; we do **not** claim a speedup or slowdown in coding productivity from agent count. PR concurrency, submission cadence, cache state and GitHub scheduling vary. The seven simultaneous benchmark jobs also share account scheduling capacity. Three agents used the same inherited gpt-6-astra model; a separate read-only research agent did not author features.

The frozen primary dataset includes 20 workflow runs / 140 successful jobs: three setup runs, thirteen feature/landing runs, two same-SHA repeats and two documentation-only PR probes ([#8](https://github.com/ericclemmons/effect-ci-github-baseline/pull/8), [#9](https://github.com/ericclemmons/effect-ci-github-baseline/pull/9)). Later documentation landings and report publication runs are excluded by this explicit snapshot boundary. No runs in this dataset failed or were cancelled. All nine feature pushes have a recorded run.

Tests exercise feature behavior; no browser timing or video was recorded. No sleeps, invented check durations, or modeled CI totals. An intentional local wrong-answer probe failed under Effect CI before restoring the code; it is not counted as a GitHub CI failure.

## What this does not establish

Effect CI ran as its real CLI **on GitHub-hosted runners**, with actual Linux tracing and cache archives. The Cloudflare-hosted service required authentication and was not measured. No hosted durability, trusted cross-runner attestation, dollar savings, or large-monorepo performance is established. The result is not evidence that Effect CI is useless generally. It is evidence that this small app supplies no performance reason to prefer it over a well-configured native job.

## Reproduce and inspect

- [Paired run CSV](paired-runs.csv): one row per revision/configuration, URLs and timings.
- [Summary JSON](summary.json) and [raw GitHub API records](raw.json).
- [Per-run receipts](receipts): exact measured durations, exit codes, source SHA, CLI result, and timestamped step events.
- `python3 benchmark/analyze.py` regenerates the CSV and summary from these retained records.
- `python3 benchmark/collect.py` collects a **new** timestamped snapshot under `.measurements/comparison`, preserving this published dataset.
- [Workflow](../.github/workflows/ci.yml), [measurement wrapper](../scripts/measure.mjs), [Effect CI workflow](../.cloudflare/ci/workflow.ts), and [protocol](../EXPERIMENT.md).

Feedback time is GitHub run creation to the last job completion for that configuration. Runner time includes checkout, installation, cache/artifact handling and cleanup. Command execution uses monotonic subsecond timestamps; GitHub job timestamps have second precision. Cache hit counts come from `cache hit, replaying` in command logs, not from an Actions cache-archive hit flag. Successful status alone is not proof of reuse.
