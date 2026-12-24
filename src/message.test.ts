import { expect, it } from "vite-plus/test";
import { message, messageFor } from "./message";

it("exports a non-empty message", () => {
  expect(typeof message).toBe("string");
  expect(message.trim().length).toBeGreaterThan(0);
});

it("greets one person by name", () => {
  expect(messageFor("Ada")).toBe("Hello from a shared package. Welcome, Ada.");
});

it("ignores spaces around a name, and an empty one", () => {
  expect(messageFor("  Ada ")).toBe("Hello from a shared package. Welcome, Ada.");
  expect(messageFor(" ")).toBe("Hello from a shared package.");
});
