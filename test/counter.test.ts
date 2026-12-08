import { test } from "node:test";
import assert from "node:assert/strict";
import { increment } from "../src/counter.ts";
test("counter advances from zero and a positive value", () => { assert.equal(increment(0), 1); assert.equal(increment(4), 5); });

import { decrement } from "../src/counter.ts";
test("decrement stops at zero", () => { assert.equal(decrement(4), 3); assert.equal(decrement(0), 0); });

import { reset } from "../src/counter.ts";
test("reset returns to the initial value", () => assert.equal(reset(), 0));
for (const step of [1, 5, 10]) {
  test(`counter supports step ${step} and clamps at zero`, () => {
    assert.equal(increment(2, step), 2 + step);
    assert.equal(decrement(20, step), 20 - step);
    assert.equal(decrement(0, step), 0);
    assert.equal(decrement(step - 1, step), 0);
  });
}
