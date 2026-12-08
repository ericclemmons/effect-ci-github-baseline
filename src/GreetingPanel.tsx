import { useState } from "react";
import { greeting } from "./greeting";
export function GreetingPanel() {
  const [name, setName] = useState("visitor");
  return <div><h1>{greeting(name)}</h1><label>Your name <input value={name} onChange={event => setName(event.target.value)} /></label></div>;
}
