import { useState } from "react";
import { greeting, type Locale } from "./greeting";
export function GreetingPanel() {
  const [name, setName] = useState("visitor");
  const [locale, setLocale] = useState<Locale>("en");
  return <div><h1 aria-live="polite">{greeting(name, locale)}</h1><label>Language <select value={locale} onChange={event => setLocale(event.target.value as Locale)}><option value="en">English</option><option value="es">Español</option><option value="fr">Français</option></select></label><label>Your name <input value={name} onChange={event => setName(event.target.value)} /></label></div>;
}
