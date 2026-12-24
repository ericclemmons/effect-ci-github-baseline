import { expect, it } from "vite-plus/test";
import { message, messageFor } from "./message";

it("exports a non-empty message", () => {
  expect(typeof message).toBe("string");
  expect(message.trim().length).toBeGreaterThan(0);
});

it("greets one person by name", () => {
  expect(messageFor("Ada")).toBe("Hello from a shared package. Welcome, Ada.");
});
