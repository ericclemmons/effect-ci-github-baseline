import { greeting } from "../packages/greeting/message";

export const message = greeting;

/** A greeting for one person. */
export const messageFor = (name: string) => `${greeting} Welcome, ${name}.`;
