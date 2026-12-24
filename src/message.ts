import { greeting } from "../packages/greeting/message";

export const message = greeting;

/** A greeting for one person. */
export const messageFor = (name: string) => {
  const trimmed = name.trim();
  return trimmed ? `${greeting} Welcome, ${trimmed}.` : greeting;
};
