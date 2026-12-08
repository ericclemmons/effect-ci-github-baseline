import { test } from "node:test";
import assert from "node:assert/strict";
import { greeting } from "../src/greeting.ts";
test("greeting addresses the visitor", () => assert.equal(greeting("Eric"), "Hello, Eric!"));
test("blank input welcomes a visitor", () => assert.equal(greeting("  "), "Hello, visitor!"));
test("surrounding spaces are ignored", () => assert.equal(greeting(" Eric "), "Hello, Eric!"));
test("Spanish greeting and fallback", () => { assert.equal(greeting(" Eric ", "es"), "Hola, Eric!"); assert.equal(greeting(" ", "es"), "Hola, visitante!"); });
test("French greeting and fallback", () => { assert.equal(greeting(" Eric ", "fr"), "Bonjour, Eric!"); assert.equal(greeting("", "fr"), "Bonjour, visiteur!"); });
