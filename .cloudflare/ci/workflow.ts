import * as CI from "effect-ci";
const checkout = CI.action("checkout", function* () {
  const source = yield* CI.Source;
  // Support the deployed host SDK and the published client SDK.
  return () => typeof source.checkout === "function" ? source.checkout() : source.checkout;
});
// Dependencies are installed by each backend before this workflow.
const check = (name: string) => CI.check(name, function* () {
  const workspace = yield* checkout();
  return () => workspace.exec(`pnpm run ${name}`);
}, { reuse: true });
export const lint = check("lint");
export const typecheck = check("typecheck");
export const test = check("test");
export const build = check("build");
export default CI.workflow("matched-ci", function* () {
  yield* CI.parallel([lint(), typecheck(), test(), build()]);
});
