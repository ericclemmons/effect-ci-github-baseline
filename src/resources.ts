export type ResourceCategory = "docs" | "community";
export type ResourceFilter = "all" | ResourceCategory;

export const resources: { title: string; url: string; category: ResourceCategory }[] = [
  { title: "Vite documentation", url: "https://vite.dev/", category: "docs" },
  { title: "React documentation", url: "https://react.dev/", category: "docs" },
  { title: "TypeScript handbook", url: "https://www.typescriptlang.org/docs/", category: "docs" },
  { title: "Vite community", url: "https://chat.vite.dev/", category: "community" },
];
export const searchResources = (query: string, category: ResourceFilter = "all") => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return resources.filter(resource =>
    (category === "all" || resource.category === category) &&
    words.every(word => resource.title.toLowerCase().includes(word))
  );
};
