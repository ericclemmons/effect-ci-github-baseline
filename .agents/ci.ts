import * as CI from "effect-ci"

const build = CI.step("build", function* () {
  const workspace = yield* CI.workspace
  return yield* workspace.exec("pnpm build")
})

export const size = CI.step("size", function* () {
  const workspace = yield* build
  yield* workspace.exec("node scripts/size.mjs")
})

export const files = CI.step("files", function* () {
  const workspace = yield* build
  yield* workspace.exec("node scripts/files.mjs")
})

export default CI.on(["Push", "PullRequest", "MergeQueue"], CI.all([size, files]))
