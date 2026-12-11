export type Project = {
  slug: string;
  filename: string;
  title: string;
  description: string;
  detail: string;
  tags: string[];
  stars: string;
  metric: string;
  diagram: "system" | "analytics" | "motion";
};

export const profile = {
  name: "Alex Morgan",
  role: "Senior Frontend Architect",
  years: "15+",
  location: "Brooklyn, NY",
  summary:
    "I turn complex product problems into fast, thoughtful interfaces. For 15+ years I've helped teams build resilient React platforms, design systems, and tools that make the web feel a little more human.",
  stack: ["React", "TypeScript", "Redux Toolkit", "React Router", "MUI", "Motion", "Design Systems", "Performance"],
  resumeUrl: "mailto:hello@alexmorgan.dev?subject=Resume%20request",
};

export const projects: Project[] = [
  {
    slug: "atlas-design-system",
    filename: "01_atlas-design-system.tsx",
    title: "Atlas Design System",
    description: "A token-driven component platform unifying six product surfaces and accelerating delivery across a 40-person team.",
    detail:
      "Led architecture and adoption of a composable React design system. Built accessible primitives, visual regression workflows, and a versioned token pipeline that reduced UI inconsistencies and cut feature build time by 35%.",
    tags: ["React", "TypeScript", "Tokens", "Storybook"],
    stars: "1.8k",
    metric: "−35% delivery time",
    diagram: "system",
  },
  {
    slug: "signal-analytics",
    filename: "02_signal-analytics-canvas.tsx",
    title: "Signal Analytics Canvas",
    description: "A real-time analytics workspace rendering high-volume event streams without sacrificing interaction quality.",
    detail:
      "Designed a streaming dashboard with virtualized data grids, worker-backed transforms, and resilient query state. The canvas stays responsive while exploring millions of records and supports shareable, deep-linked views.",
    tags: ["React", "Web Workers", "D3", "WebSocket"],
    stars: "924",
    metric: "1M+ events / view",
    diagram: "analytics",
  },
  {
    slug: "motion-workbench",
    filename: "03_motion-ui-workbench.tsx",
    title: "Motion UI Workbench",
    description: "A practical animation toolkit for expressive product transitions with accessibility and performance built in.",
    detail:
      "Created a motion system of reusable primitives, spring presets, and reduced-motion behavior. Product teams compose transitions declaratively while keeping interactions predictable across touch and keyboard input.",
    tags: ["Motion", "React", "A11y", "Performance"],
    stars: "612",
    metric: "60fps interactions",
    diagram: "motion",
  },
];

export const skills = [
  { label: "Frontend architecture & React", percent: 98, note: "React, TypeScript, system design" },
  { label: "State & routing systems", percent: 94, note: "Redux Toolkit, data flow, URL state" },
  { label: "UI engineering & design systems", percent: 96, note: "MUI, accessibility, Storybook" },
  { label: "Animation & web performance", percent: 91, note: "Motion, profiling, Core Web Vitals" },
];

export const tools = ["Git", "Vite", "Webpack", "Playwright", "Figma", "Storybook", "Docker"];

export const writings = [
  { date: "2025-11-18", slug: "design-systems-that-scale.md", title: "Design systems that scale beyond the component library" },
  { date: "2025-09-06", slug: "react-state-in-2025.md", title: "A calmer way to think about state in React" },
  { date: "2025-07-22", slug: "motion-with-intent.md", title: "Motion with intent: designing feedback, not decoration" },
];

export const openSource = [
  { name: "react-zsh-emulator", stars: "2.8k", description: "Composable terminal UI primitives for React." },
  { name: "mui-terminal-kit", stars: "1.4k", description: "A crisp, accessible terminal theme for MUI." },
  { name: "motion-grid-layout", stars: "986", description: "Layout transitions for data-dense interfaces." },
];

export const socials = [
  { label: "github.com/alexmorgan", href: "https://github.com/" },
  { label: "linkedin.com/in/alexmorgan", href: "https://www.linkedin.com/" },
  { label: "x.com/alexmorgan", href: "https://x.com/" },
  { label: "hello@alexmorgan.dev", href: "mailto:hello@alexmorgan.dev" },
];

export const routeByDirectory: Record<string, string> = {
  "~": "/",
  projects: "/projects",
  skills: "/skills",
  writings: "/writings",
  "personal-work": "/personal",
  contact: "/contact",
};

export const directoryByRoute: Record<string, string> = {
  "/": "~",
  "/projects": "projects",
  "/skills": "skills",
  "/writings": "writings",
  "/personal": "personal-work",
  "/contact": "contact",
};
