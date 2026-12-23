import { expect, test } from "vite-plus/test";
import { greeting } from "./greeting.ts";

test("greets by name", () => {
  expect(greeting("Ada")).toBe("Hello, Ada");
});
