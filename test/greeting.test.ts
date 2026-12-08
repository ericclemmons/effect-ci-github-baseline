import { test } from "node:test";
import assert from "node:assert/strict";
import { greeting } from "../src/greeting.ts";
test("greeting addresses the visitor", () => assert.equal(greeting("Eric"), "Hello, Eric!"));
