import { test } from "node:test";
import assert from "node:assert/strict";
import { increment } from "../src/counter.ts";
test("counter advances from zero and a positive value", () => { assert.equal(increment(0), 1); assert.equal(increment(4), 5); });
