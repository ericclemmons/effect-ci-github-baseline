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
// paired warm-up 12082316
// paired sample 12082316 1
// paired sample 12082316 2
// paired sample 12082316 3
// paired sample 12082316 4
// paired sample 12082316 5
// paired sample 12082316 6
// paired sample 12082316 7
// paired sample 12082316 8
// paired sample 12082316 9
// paired sample 12082316 10
