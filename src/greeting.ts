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
// paired warm-up 12082217
// paired sample 12082217 1
// paired sample 12082217 2
// paired sample 12082217 3
// paired sample 12082217 4
// paired sample 12082217 5
// paired sample 12082217 6
// paired sample 12082217 7
// paired sample 12082217 8
// paired sample 12082217 9
// paired sample 12082217 10
