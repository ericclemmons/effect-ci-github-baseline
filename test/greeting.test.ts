import { test } from "node:test";
import assert from "node:assert/strict";
import { greeting } from "../src/greeting.ts";
test("greeting addresses the visitor", () => assert.equal(greeting("Eric"), "Hello, Eric!"));
test("blank input welcomes a visitor", () => assert.equal(greeting("  "), "Hello, visitor!"));
test("surrounding spaces are ignored", () => assert.equal(greeting(" Eric "), "Hello, Eric!"));

const examples = [
  { locale: "en", name: "Eric", expected: "Hello, Eric!", blank: "Hello, visitor!" },
  { locale: "es", name: "María", expected: "Hola, María!", blank: "Hola, visitante!" },
  { locale: "fr", name: "Élodie", expected: "Bonjour, Élodie!", blank: "Bonjour, visiteur!" },
  { locale: "it", name: "Niccolò", expected: "Ciao, Niccolò!", blank: "Ciao, visitatore!" },
] as const;

for (const { locale, name, expected, blank } of examples) {
  test(`${locale} welcomes a named visitor and trims surrounding whitespace`, () => {
    assert.equal(greeting(name, locale), expected);
    assert.equal(greeting(` \t${name}\n `, locale), expected);
  });
  test(`${locale} uses its localized fallback for empty and whitespace-only names`, () => {
    assert.equal(greeting("", locale), blank);
    assert.equal(greeting(" \t\n ", locale), blank);
  });
}
