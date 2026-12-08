export type GreetingLocale = "en" | "es" | "fr";

const translations = {
  en: { hello: "Hello", visitor: "visitor" },
  es: { hello: "Hola", visitor: "visitante" },
  fr: { hello: "Bonjour", visitor: "visiteur" },
};

export const greeting = (name: string, locale: GreetingLocale = "en") => {
  const translation = translations[locale];
  return `${translation.hello}, ${name.trim() || translation.visitor}!`;
};
