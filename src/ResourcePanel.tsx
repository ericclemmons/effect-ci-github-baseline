import { useState } from "react";
import { searchResources } from "./resources";
export function ResourcePanel() {
  const [query, setQuery] = useState("");
  const matches = searchResources(query);
  return <div><label>Find documentation <input value={query} onChange={event => setQuery(event.target.value)} /></label>{matches.length === 0 && <p role="status">No matching documentation.</p>}<ul>{matches.map(resource => <li key={resource.url}><a href={resource.url}>{resource.title}</a></li>)}</ul></div>;
}
