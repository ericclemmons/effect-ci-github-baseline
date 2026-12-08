import { test } from "node:test";
import assert from "node:assert/strict";
import { searchResources } from "../src/resources.ts";
test("search finds React documentation", () => assert.deepEqual(searchResources("React").map(r => r.title), ["React documentation"]));
test("empty search shows all resources", () => assert.equal(searchResources("").length, 3));
