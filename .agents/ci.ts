import * as CI from "effect-ci";

export const typecheck = CI.step("typecheck", function* () {
  const workspace = yield* CI.workspace;
  yield* workspace.exec("pnpm typecheck");
});

export const test = CI.step("test", function* () {
  const workspace = yield* CI.workspace;
  yield* workspace.exec("pnpm test");
});

export const build = CI.step("build", function* () {
  const workspace = yield* CI.workspace;
  return yield* workspace.exec("pnpm build");
});

export default CI.on(["Push", "MergeQueue"], CI.all([typecheck, test, build]));
