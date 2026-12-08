import { test } from "node:test";
import assert from "node:assert/strict";
import { increment, decrement, reset } from "../src/counter.ts";

test("counter defaults to steps of one", () => {
  assert.equal(increment(0), 1);
  assert.equal(increment(4), 5);
  assert.equal(decrement(4), 3);
  assert.equal(decrement(0), 0);
});

for (const step of [1, 5, 10, 20]) {
  test(`counter increases and decreases by ${step}`, () => {
    assert.equal(increment(0, step), step);
    assert.equal(increment(4, step), 4 + step);
    assert.equal(decrement(20, step), 20 - step);
  });

  test(`decrement clamps at zero for step ${step}`, () => {
    assert.equal(decrement(0, step), 0);
    assert.equal(decrement(step, step), 0);
    assert.equal(decrement(step - 1, step), 0);
  });
}

test("changing steps and resetting keeps counter behavior consistent", () => {
  let count = increment(0, 10);
  count = decrement(count, 5);
  assert.equal(count, 5);
  count = increment(count);
  assert.equal(count, 6);
  count = decrement(count, 10);
  assert.equal(count, 0);
  count = increment(count, 5);
  assert.equal(count, 5);
  count = reset();
  assert.equal(count, 0);
  assert.equal(increment(count, 10), 10);
  assert.equal(reset(), 0);
});
