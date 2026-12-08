export type Category = "all" | "docs" | "community";
export const resources = [
  { title: "Vite documentation", category: "docs", url: "https://vite.dev/" },
  { title: "React documentation", category: "docs", url: "https://react.dev/" },
  { title: "TypeScript handbook", category: "docs", url: "https://www.typescriptlang.org/docs/" },
  { title: "Vite community", category: "community", url: "https://chat.vite.dev/" },
];
export const searchResources = (query: string, category: Category = "all") => resources.filter((resource) => (category === "all" || category === resource.category) && resource.title.toLowerCase().includes(query.trim().toLowerCase()));
