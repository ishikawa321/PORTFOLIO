export type Project = {
  id: string;
  name: string;
  category: string;
  description: string;
  details: string;
  stack: string[];
  kind: "web" | "mobile";
  preview: string;
  liveUrl: string | null;
  features?: string[];
  sourceUrl: string | null;
};
export const projects: Project[] = [
  {
    id: "bukidnon",
    name: "Bukidnon Explore",
    category: "Tourism website",
    kind: "web",
    description: "Discover the landscapes, culture, and adventures of Bukidnon.",
    details: "A destination website showcasing Bukidnon through scenic imagery, places to explore, local experiences, and stories about the province. Built to bring the beauty of the highlands to the screen.",
    stack: ["React", "CSS"],
    preview: "/projects/bukidnon.jpg",
    liveUrl: "https://bukidnon-scenes.vercel.app/",
    sourceUrl: "https://github.com/ishikawa321/BUKIDNON__",
  },
  {
    id: "atelier",
    name: "ATELIER.",
    category: "Fashion e-commerce website",
    kind: "web",
    description: "A considered shopping experience for modern wardrobe essentials.",
    details: "A fashion e-commerce portfolio demonstration with curated collections, product discovery, a wishlist, and a shopping bag. Editorial imagery and restrained typography give the storefront a distinctive, refined identity.",
    stack: ["React", "CSS"],
    preview: "/projects/atelier.jpg",
    liveUrl: "https://atelier-4ij7.vercel.app/",
    sourceUrl: null,
  },
  {
    id: "waterdistrict",
    name: "Water District Connect",
    category: "Water services web application",
    kind: "web",
    description: "Connecting Maramag Water District consumers and office services.",
    details: "A web application for Maramag Water District that brings consumer services and an office workspace into one place. The sign-in experience supports existing clients, administrators, and staff, with account creation subject to administrator approval.",
    stack: ["React", "CSS"],
    preview: "/projects/waterdistrict.jpg",
    liveUrl: "https://maramag-waterdistrict-web.vercel.app/login",
    sourceUrl: null,
  },
  {
    id: "audivelle",
    name: "Audivelle",
    category: "Android music player",
    kind: "mobile",
    description: "Discover your next favorite track. Keep your music close.",
    details: "A mobile music player built with Flutter and Dart, with Firebase authentication and cloud data. Audivelle brings music discovery, personal playlists, downloads, and background playback into a dark, colorful listening experience.",
    stack: ["Flutter", "Dart", "Firebase"],
    features: ["Music search and discovery", "Personal playlists", "Downloaded music", "Background audio and media controls"],
    preview: "/projects/audivelle.png",
    liveUrl: null,
    sourceUrl: null,
  },
  {
    id: "checkmate",
    name: "CheckMate",
    category: "Android chess application",
    kind: "mobile",
    description: "A thoughtful move. A new challenge. Your next match.",
    details: "A native Android chess application built with Kotlin and Room. Play against another person on the same device or challenge a chess bot, save a match for later, and revisit your move history. The project includes chess move validation, draw rules, and automated rule tests.",
    stack: ["Kotlin", "Room", "SQLite"],
    features: ["Local two-player and chess bot modes", "Save and resume matches", "Match history and move notation", "Chess move validation and draw rules"],
    preview: "/projects/checkmate.png",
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
  { name: "Mobile development", items: ["Flutter", "Dart", "Kotlin"] },
  { name: "Desktop development", items: ["C#", "Avalonia"] },
  {
    name: "Backend & tools",
    items: ["Python", "PHP", "Supabase", "MySQL", "SQLite", "GitHub"],
  },
];
