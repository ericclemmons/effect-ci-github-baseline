import { useState } from "react";
import { searchResources, type Category } from "./resources";
export function ResourcePanel() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("all");
  const matches = searchResources(query, category);
  return <div><label>Category <select value={category} onChange={event => setCategory(event.target.value as Category)}><option value="all">All</option><option value="docs">Documentation</option><option value="community">Community</option></select></label><p role="status">{matches.length} results</p><label>Find documentation <input value={query} onChange={event => setQuery(event.target.value)} /></label>{matches.length === 0 && <p role="status">No matching documentation.</p>}<ul>{matches.map(resource => <li key={resource.url}><a href={resource.url}>{resource.title}</a></li>)}</ul></div>;
}
