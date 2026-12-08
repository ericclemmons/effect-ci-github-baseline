import { test } from "node:test";
import assert from "node:assert/strict";
import { increment } from "../src/counter.ts";
test("counter advances from zero and a positive value", () => { assert.equal(increment(0), 1); assert.equal(increment(4), 5); });

import { decrement } from "../src/counter.ts";
test("decrement stops at zero", () => { assert.equal(decrement(4), 3); assert.equal(decrement(0), 0); });
