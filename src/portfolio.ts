// Replace these concept entries with real projects. Set links to real HTTPS URLs.
export type Project = {
  id: string;
  name: string;
  category: string;
  description: string;
  details: string;
  stack: string[];
  kind: "web" | "mobile" | "desktop";
  liveUrl: string | null;
  sourceUrl: string | null;
};
export const projects: Project[] = [
  {
    id: "gather",
    name: "Gather",
    category: "Web application",
    kind: "web",
    description: "A calmer way to keep a growing business in focus.",
    details:
      "A dashboard concept for bringing orders, products, and daily activity into one clear workspace. Designed around readable data, quick navigation, and the everyday needs of a small business.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
    liveUrl: null,
    sourceUrl: null,
  },
  {
    id: "daylight",
    name: "Daylight",
    category: "Mobile application",
    kind: "mobile",
    description: "Small daily habits. A little more room to grow.",
    details:
      "A mobile habit-tracking concept with a gentle daily overview, simple check-ins, and progress at a glance. A study in making useful routines feel approachable on a small screen.",
    stack: ["Flutter", "Dart", "SQLite"],
    liveUrl: null,
    sourceUrl: null,
  },
  {
    id: "deskflow",
    name: "Deskflow",
    category: "Desktop application",
    kind: "desktop",
    description: "An organized workspace for work that needs focus.",
    details:
      "A desktop productivity concept for organizing tasks and project notes in a focused workspace. A study in clear hierarchy, familiar desktop interactions, and local-first organization.",
    stack: ["C#", "Avalonia", "SQLite"],
    liveUrl: null,
    sourceUrl: null,
  },
];
export const skillGroups = [
  {
    name: "Web development",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Vite",
    ],
  },
  { name: "Mobile development", items: ["Flutter", "Dart"] },
  { name: "Desktop development", items: ["C#", "Avalonia"] },
  {
    name: "Backend & tools",
    items: ["Python", "PHP", "Supabase", "MySQL", "SQLite", "GitHub"],
  },
];
