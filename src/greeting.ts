export type Locale = "en" | "es" | "fr";
const words = { en: ["Hello", "visitor"], es: ["Hola", "visitante"], fr: ["Bonjour", "visiteur"] } as const;
export const greeting = (name: string, locale: Locale = "en") => `${words[locale][0]}, ${name.trim() || words[locale][1]}!`;
