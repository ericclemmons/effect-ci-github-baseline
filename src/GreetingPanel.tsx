import { useState } from "react";
import { greeting } from "./greeting";
import type { GreetingLocale } from "./greeting";
export function GreetingPanel() {
  const [name, setName] = useState("visitor");
  const [locale, setLocale] = useState<GreetingLocale>("en");
  return (
    <div>
      <h1 aria-live="polite">{greeting(name, locale)}</h1>
      <label>
        Your name <input value={name} onChange={event => setName(event.target.value)} />
      </label>
      <label>
        Language
        <select value={locale} onChange={event => {
          const value = event.target.value;
          if (value === "en" || value === "es" || value === "fr" || value === "it") setLocale(value);
        }}>
          <option value="en" lang="en">English</option>
          <option value="es" lang="es">Español</option>
          <option value="fr" lang="fr">Français</option>
          <option value="it" lang="it">Italiano</option>
        </select>
      </label>
    </div>
  );
}
