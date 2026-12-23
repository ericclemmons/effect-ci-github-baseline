import * as CI from "@effect-ci/ci"

export const lint = CI.step("lint", function* () {
  const workspace = yield* CI.workspace

  yield* workspace.exec("npm run lint")
})

export const test = CI.step("test", function* () {
  const workspace = yield* CI.workspace

  yield* workspace.exec("npm test")
})

export const build = CI.step("build", function* () {
  const workspace = yield* CI.workspace

  return yield* workspace.exec("npm run build")
})

const checks = CI.all([lint, test, build])

export const schedule = "0 3 * * *"

export const nightly = CI.workflow("nightly", function* () {
  yield* checks
})

export default CI.on({
  Push: checks,
  PullRequest: checks,
  MergeQueue: checks,
  Schedule: nightly,
})
