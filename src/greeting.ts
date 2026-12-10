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
// branch change 1 12082341
// branch change 2 12082341
// branch change 3 12082341
// branch change 4 12082341
// branch change 5 12082341
// branch change 6 12082341
// branch change 7 12082341
// branch change 8 12082341
// branch change 9 12082341
// branch change 10 12082341
// branch change 1 12090008
// branch change 2 12090008
// branch change 3 12090008
// branch change 4 12090008
// branch change 5 12090008
// branch change 6 12090008
// branch change 7 12090008
// branch change 8 12090008
// branch change 9 12090008
// branch change 10 12090008
// branch change 11 12090008
// branch change 12 12090008
// branch change 13 12090008
// branch change 14 12090008
// branch change 15 12090008
// branch change 16 12090008
// branch change 1 12090856
// branch change 2 12090856
// branch change 3 12090856
// branch change 4 12090856
// branch change 5 12090856
// branch change 6 12090856
// branch change 7 12090856
// branch change 8 12090856
// branch change 9 12090856
// branch change 10 12090856
// branch change 11 12090856
// branch change 12 12090856
// pr 1 commit 1 12100437
// pr 1 commit 2 12100437
// pr 1 commit 3 12100437
// pr 1 commit 1 12100443
// pr 1 commit 2 12100443
// pr 1 commit 3 12100443
// pr 2 commit 1 12100443
// pr 2 commit 2 12100443
// pr 2 commit 3 12100443
// pr 3 commit 1 12100443
// pr 3 commit 2 12100443
// pr 3 commit 3 12100443
