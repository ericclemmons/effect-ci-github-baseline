import * as CI from "effect-ci"

export const check = CI.step("Turbo CI", function* () {
  const workspace = yield* CI.workspace
  return yield* workspace.exec("npm run check")
})

export default CI.on(["Push", "PullRequest", "MergeQueue"], check)
