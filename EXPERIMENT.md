# Matched comparison protocol

Same pushed revision, same Node 24, pnpm 12.14.0, lockfile, ubuntu-latest and four commands for every arm:
1. Plain GitHub, four parallel jobs (lint/typecheck/test/build).
2. Plain GitHub, one job, four commands in parallel (native-one).
3. Effect CI 0.1.18, one job, tracing reuse forced off (effect-force).
4. Effect CI 0.1.18, one job, tracing reuse enabled (effect), persisted through actions/cache.

Every arm installs the same dependencies including Effect CI. Dependency download caching enabled in all arms. No artificial delays. Actual reuse must be established from command logs, not archive cache-hit flags. Job times include instrumentation/artifact upload; report timed execution separately. Each arm is independently scheduled; queue noise and concurrent experiment load affect feedback time.

One agent and three independent agents implement the same three requests in separate experiment/single and experiment/multi branches starting from the same setup commit. All arms observe each revision. This controls CI input within each revision; variation in agent-generated implementations and number of pushes prevents a causal claim about agent throughput. Compare matched per-revision CI metrics, report actual commits and PRs. Same-SHA workflow_dispatch repeats and a README-only revision test warm reuse and unaffected inputs. Keep failures and missed/coalesced pushes.

Feature requests: counter supports selectable positive steps 1/5/10 and clamps decrement at zero; greeting supports English/Spanish/French and blank-name fallbacks; documentation supports all/docs/community category filtering plus case-insensitive trimmed search and empty results. Keep feature modules separate so source changes can demonstrate invalidation. Tests must cover user-visible behavior.

Hosted Cloudflare is not measured by this experiment. Local CLI on real GitHub runners is measured; no signed cross-runner attestation is claimed. Output from scripts/measure.mjs and raw GitHub API evidence are retained. The previous pilot remains a separate dataset.
