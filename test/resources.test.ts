import { test } from "node:test";
import assert from "node:assert/strict";
import { searchResources } from "../src/resources.ts";
test("search finds React documentation", () => assert.deepEqual(searchResources("React").map(r => r.title), ["React documentation"]));
test("empty search shows all resources", () => assert.equal(searchResources("").length, 3));
test("search ignores case and surrounding spaces", () => assert.equal(searchResources(" REACT ").length, 1));
test("unmatched search has no results", () => assert.deepEqual(searchResources("missing"), []));
