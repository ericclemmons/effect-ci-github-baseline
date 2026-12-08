export type GreetingLocale = "en" | "es" | "fr" | "it";

const translations = {
  en: { hello: "Hello", visitor: "visitor" },
  es: { hello: "Hola", visitor: "visitante" },
  fr: { hello: "Bonjour", visitor: "visiteur" },
  it: { hello: "Ciao", visitor: "visitatore" },
};

export const greeting = (name: string, locale: GreetingLocale = "en") => {
  const translation = translations[locale];
  return `${translation.hello}, ${name.trim() || translation.visitor}!`;
};
// paired warm-up 12082209
// paired sample 12082205 3
// paired sample 12082209 1
// paired sample 12082209 2
