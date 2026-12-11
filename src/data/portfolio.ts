import { parseProjectMarkdown, parseWritingMarkdown } from "../utils/markdown";

export type Project = {
  slug: string;
  filename: string;
  title: string;
  description: string;
  content: string;
  tags: string[];
  metric: string;
  diagram: "pipeline" | "gateway" | "tender";
};

export type Writing = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
};

export const profile = {
  name: "Rakesh Noothi",
  role: "Backend Software Engineer | Golang Developer",
  years: "1+",
  location: "Pune, Maharashtra, India",
  photoUrl: "rakesh-noothi-professional-photo.png",
  summary:
    "Backend Software Engineer focused on Go, real-time data, and high-volume systems. Contributed to a fleet-tracking platform processing live data from 100,000+ GPS devices, and built reliable messaging services with Kafka, Redis, and PostgreSQL.",
  stack: ["Go", "Kafka", "Redis", "PostgreSQL", "PostGIS", "Microservices", "REST APIs", "Distributed Systems"],
  resumeUrl: "/Rakesh_Noothi_Backend_Engineer.pdf",
};

const projectFiles = import.meta.glob<string>("/projects/*.md", { eager: true, query: "?raw", import: "default" });
export const projects: Project[] = Object.entries(projectFiles)
  .sort(([left], [right]) => left.localeCompare(right))
  .map(([filePath, source]) => parseProjectMarkdown(filePath, source));

export const skills = [
  { label: "Languages", items: ["Go (Golang)", "JavaScript", "Java"] },
  { label: "Backend & APIs", items: ["Go Fiber", "REST APIs", "Microservices", "GORM", "JWT Authentication", "Distributed Systems"] },
  { label: "Databases & Caching", items: ["PostgreSQL", "PostGIS", "Redis"] },
  { label: "Messaging & Real-Time", items: ["Kafka", "WebSockets", "Pub/Sub Architecture"] },
  { label: "Concurrency & Reliability", items: ["Goroutines", "Channels", "Worker Pools", "Circuit Breakers", "Graceful Shutdown", "Retries"] },
  { label: "Cloud & DevOps", items: ["Docker", "Linux", "Container Networking"] },
  { label: "Tools & Practices", items: ["Data Structures & Algorithms", "Networking Fundamentals", "System Design", "Git", "Postman", "Grafana", "Prometheus", "pprof"] },
];

export const experience = {
  role: "Associate Software Developer",
  company: "Shaurya Technosoft Pvt. Ltd.",
  dates: "July 2025 – Present",
  summary: "Backend engineering across vehicle tracking and SMS gateway platforms, collaborating with backend, frontend, and QA teams.",
  highlights: [
    "Built and maintained high-throughput Go services for fleet tracking and multi-vendor messaging.",
    "Improved production reliability with concurrent processing, Kafka retry/backoff, circuit breakers, and graceful shutdown.",
    "Used Prometheus monitoring, debugging, and performance profiling to resolve production issues.",
  ],
};

const writingFiles = import.meta.glob<string>("/writing/*.md", { eager: true, query: "?raw", import: "default" });
export const writings: Writing[] = Object.entries(writingFiles)
  .sort(([left], [right]) => left.localeCompare(right))
  .map(([filePath, source]) => parseWritingMarkdown(filePath, source));

export const socials = [
  { label: "github.com/rakeshnoothi", href: "https://github.com/rakeshnoothi" },
  { label: "linkedin.com/in/rakesh-noothi", href: "https://www.linkedin.com/in/rakesh-noothi" },
  { label: "rakeshnoothi9@gmail.com", href: "mailto:rakeshnoothi9@gmail.com" },
  { label: "+91 77029 68680", href: "tel:+917702968680" },
];

export const directoryByRoute: Record<string, string> = {
  "/": "~",
  "/projects": "projects",
  "/skills": "skills",
  "/experience": "experience",
  "/writings": "writings",
  "/contact": "contact",
};
