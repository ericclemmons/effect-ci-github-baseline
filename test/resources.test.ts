import { test } from "node:test";
import assert from "node:assert/strict";
import { searchResources } from "../src/resources.ts";
test("search finds React documentation", () => assert.deepEqual(searchResources("React").map(r => r.title), ["React documentation"]));
test("empty search shows all resources", () => assert.equal(searchResources("").length, 4));
test("search ignores case and surrounding spaces", () => assert.equal(searchResources(" REACT ").length, 1));
test("unmatched search has no results", () => assert.deepEqual(searchResources("missing"), []));

test("search matches every query word regardless of order or whitespace", () => {
  for (const query of ["React documentation", "documentation React", " \tDOCUMENTATION\n  react\r\n"]) {
    assert.deepEqual(searchResources(query).map(r => r.title), ["React documentation"]);
  }
  assert.deepEqual(searchResources("React missing"), []);
  assert.deepEqual(searchResources("React Vite"), []);
});

test("multi-word search retains category filtering and partial matches", () => {
  assert.deepEqual(searchResources("doc vite", "docs").map(r => r.title), ["Vite documentation"]);
  assert.deepEqual(searchResources("community vite", "community").map(r => r.title), ["Vite community"]);
  assert.deepEqual(searchResources("doc vite", "community"), []);
  assert.deepEqual(searchResources("community vite", "docs"), []);
});

test("docs category preserves the three documentation resources", () => {
  assert.deepEqual(searchResources("", "docs").map(r => r.title), [
    "Vite documentation", "React documentation", "TypeScript handbook",
  ]);
});

test("community category exposes the Vite community link", () => {
  assert.deepEqual(searchResources("", "community"), [
    { title: "Vite community", url: "https://chat.vite.dev/", category: "community" },
  ]);
});

test("search combines normalized text and category", () => {
  assert.deepEqual(searchResources(" VITE ", "docs").map(r => r.title), ["Vite documentation"]);
  assert.deepEqual(searchResources(" VITE ", "community").map(r => r.title), ["Vite community"]);
  assert.deepEqual(searchResources("React", "community"), []);
  assert.deepEqual(searchResources("missing", "docs"), []);
});

test("all category and default search include both Vite resources", () => {
  const expected = ["Vite documentation", "Vite community"];
  assert.deepEqual(searchResources("vite", "all").map(r => r.title), expected);
  assert.deepEqual(searchResources("vite").map(r => r.title), expected);
});

test("whitespace-only search respects category", () => {
  assert.equal(searchResources("   ").length, 4);
  assert.equal(searchResources("   ", "docs").length, 3);
  assert.equal(searchResources("   ", "community").length, 1);
});
