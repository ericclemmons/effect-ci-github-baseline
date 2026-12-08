import { useState } from "react";
import { searchResources } from "./resources";
import type { ResourceFilter } from "./resources";
export function ResourcePanel() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ResourceFilter>("all");
  const matches = searchResources(query, category);
  return (
    <div>
      <label>Find resources <input value={query} onChange={event => setQuery(event.target.value)} /></label>
      <label>
        Resource category
        <select value={category} onChange={event => setCategory(event.target.value as ResourceFilter)}>
          <option value="all">All</option>
          <option value="docs">Docs</option>
          <option value="community">Community</option>
        </select>
      </label>
      <p role="status">
        {matches.length} {matches.length === 1 ? "resource" : "resources"} found.
        {matches.length === 0 && " No matching resources."}
      </p>
      <ul>{matches.map(resource => <li key={resource.url}><a href={resource.url}>{resource.title}</a></li>)}</ul>
    </div>
  );
}
