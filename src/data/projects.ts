// Projects. Each one is a JSON file in ./projects/, which the admin panel (/admin) creates and edits.
export { more } from "./site";

export type Cat = "ai" | "security" | "backend";
const cats: Cat[] = ["ai", "security", "backend"];

export interface Project {
  slug: string;
  title: string;
  line: string;
  category: string;
  cats: Cat[];
  image?: string;
  hue: number;
  repo?: string;
  private?: boolean;
  order: number;
}

interface ProjectFile {
  title?: string;
  line?: string;
  category?: string;
  cats?: unknown;
  image?: string;
  link?: string;
  private?: boolean;
  order?: number;
}

const files = import.meta.glob<{ default: ProjectFile }>("./projects/*.json", { eager: true });

// A stable tint per project for the placeholder poster shown before a photo is added.
const hueOf = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);

export const projects: Project[] = Object.entries(files)
  .map(([path, mod]) => {
    const d = mod.default ?? {};
    const slug = path.split("/").pop()!.replace(/\.json$/, "");
    const link = typeof d.link === "string" ? d.link.trim() : "";
    return {
      slug,
      title: (d.title ?? "").trim(),
      line: (d.line ?? "").trim(),
      category: (d.category ?? "").trim(),
      cats: Array.isArray(d.cats) ? cats.filter((c) => (d.cats as unknown[]).includes(c)) : [],
      image: d.image || undefined,
      hue: hueOf(slug),
      repo: d.private ? undefined : link || undefined,
      private: Boolean(d.private),
      order: typeof d.order === "number" ? d.order : 999,
    };
  })
  .filter((p) => p.title)
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
