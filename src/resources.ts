export const resources = [
  { title: "Vite documentation", url: "https://vite.dev/" },
  { title: "React documentation", url: "https://react.dev/" },
  { title: "TypeScript handbook", url: "https://www.typescriptlang.org/docs/" },
];
export const searchResources = (query: string) => resources.filter((resource) => resource.title.toLowerCase().includes(query.trim().toLowerCase()));
