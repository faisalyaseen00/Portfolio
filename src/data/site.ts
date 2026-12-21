// Site copy. The values live in ./site/*.json, which the admin panel (/admin) edits.
// Everything here reads those files defensively, so a half-filled entry never breaks the build.
import profileJson from "./site/profile.json";
import aboutJson from "./site/about.json";
import experienceJson from "./site/experience.json";
import servicesJson from "./site/services.json";
import toolsJson from "./site/tools.json";
import moreJson from "./site/more.json";

type Json<T> = Partial<T> & Record<string, unknown>;
const list = <T>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]).filter(Boolean) : []);
const text = (v: unknown, fallback = ""): string => (typeof v === "string" ? v.trim() : fallback);

interface Profile {
  name: string;
  short_name: string;
  role: string;
  intro: string;
  available: string;
  portrait: string;
  email: string;
  github: string;
  linkedin: string;
  description: string;
}
const p = profileJson as unknown as Json<Profile>;
const name = text(p.name, "Your Name");

export const person = {
  name,
  first: text(p.short_name) || name.split(" ")[0],
  role: text(p.role),
  email: text(p.email),
  github: text(p.github),
  linkedin: text(p.linkedin),
  available: text(p.available),
  portrait: text(p.portrait),
  description: text(p.description) || `${name}, ${text(p.role)}`,
};

export const hero = { intro: text(p.intro) };

interface About {
  title: string;
  accent: string;
  body: string;
  stats: { number: string; suffix?: string; label: string }[];
  cvs: { label: string; file: string }[];
}
const a = aboutJson as unknown as Json<About>;

export const about = { title: text(a.title), accent: text(a.accent), body: text(a.body) };

export const stats = list<About["stats"][number]>(a.stats).map((s) => ({
  n: String(s.number ?? ""),
  suffix: typeof s.suffix === "string" ? s.suffix : "",
  label: text(s.label),
}));

export const cvs = list<About["cvs"][number]>(a.cvs)
  .filter((c) => text(c.file))
  .map((c) => ({ track: text(c.label, "CV"), file: text(c.file) }));

interface Experience {
  experience: { company: string; role: string; duration: string }[];
  education: { title: string; org: string; note: string }[];
}
const e = experienceJson as unknown as Json<Experience>;

export const experience = list<Experience["experience"][number]>(e.experience).map((x) => ({
  company: text(x.company),
  role: text(x.role),
  duration: text(x.duration),
}));

export const education = list<Experience["education"][number]>(e.education).map((x) => ({
  title: text(x.title),
  org: text(x.org),
  meta: text(x.note),
}));

// Accent colours a process step can use, by the names the admin panel offers.
const colors: Record<string, string> = {
  violet: "var(--violet)",
  mint: "var(--mint)",
  sky: "var(--sky)",
  coral: "var(--accent)",
  sun: "var(--sun)",
};

interface Services {
  services: { title: string; line: string; filter: string; tools: string[] }[];
  process: { title: string; line: string; color: string }[];
}
const s = servicesJson as unknown as Json<Services>;

export const services = list<Services["services"][number]>(s.services).map((x) => ({
  title: text(x.title),
  line: text(x.line),
  filter: text(x.filter, "all"),
  tools: list<string>(x.tools),
}));

export const process = list<Services["process"][number]>(s.process).map((x) => ({
  title: text(x.title),
  line: text(x.line),
  color: colors[text(x.color)] ?? colors.violet,
}));

export const tools = list<{ icon: string; name: string }>((toolsJson as Json<{ tools: unknown }>).tools)
  .filter((t) => text(t.name))
  .map((t) => ({ icon: text(t.icon), name: text(t.name) }));

export const more = list<{ title: string; link?: string }>((moreJson as Json<{ more: unknown }>).more)
  .filter((m) => text(m.title))
  .map((m) => ({ title: text(m.title), repo: text(m.link) || undefined }));

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];
