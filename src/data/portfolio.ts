import { loadContentCollection, parseExperienceCard, parseProjectCard, parseWritingCard } from "../utils/markdown";

export type Project = {
  slug: string;
  filename: string;
  title: string;
  summary: string;
  content: string;
  technologies: string[];
  duration: {
    from: string;
    to: string;
  };
};

export type Experience = {
  slug: string;
  filename: string;
  role: string;
  company: string;
  duration: {
    from: string;
    to: string;
  };
  summary: string;
  content: string;
};

export type Writing = {
  slug: string;
  filename: string;
  title: string;
  summary: string;
  datePosted: string;
  content: string;
};

export const profile = {
  name: "Rakesh Noothi",
  role: "Backend Software Engineer | Golang Developer",
  location: "Pune, Maharashtra, India",
  photoUrl: "rakesh-noothi-professional-photo.png",
  summary:
    "Backend Software Engineer focused on Go, real-time data, and high-volume systems. Contributed to a fleet-tracking platform processing live data from 100,000+ GPS devices, and built reliable messaging services with Kafka, Redis, and PostgreSQL.",
  stack: ["Go", "Kafka", "Redis", "PostgreSQL", "PostGIS", "Microservices", "REST APIs", "Distributed Systems"],
  resumeUrl: "/Rakesh_Noothi_Backend_Engineer.pdf",
  resumeFilename: "Rakesh_Noothi_Backend_Engineer.pdf",
};

const projectCardFiles = import.meta.glob<string>("/projects/*/card.json", { eager: true, query: "?raw", import: "default" });
const projectContentFiles = import.meta.glob<string>("/projects/*/content.md", { eager: true, query: "?raw", import: "default" });
export const projects = loadContentCollection(projectCardFiles, projectContentFiles, parseProjectCard);

export const skills = [
  { label: "Languages", items: ["Go (Golang)", "JavaScript", "Java"] },
  { label: "Backend & APIs", items: ["Go Fiber", "REST APIs", "Microservices", "GORM", "JWT Authentication", "Distributed Systems"] },
  { label: "Databases & Caching", items: ["PostgreSQL", "PostGIS", "Redis"] },
  { label: "Messaging & Real-Time", items: ["Kafka", "WebSockets", "Pub/Sub Architecture"] },
  { label: "Concurrency & Reliability", items: ["Goroutines", "Channels", "Worker Pools", "Circuit Breakers", "Graceful Shutdown", "Retries"] },
  { label: "Cloud & DevOps", items: ["Docker", "Linux", "Container Networking"] },
  { label: "Tools & Practices", items: ["Data Structures & Algorithms", "Networking Fundamentals", "System Design", "Git", "Postman", "Grafana", "Prometheus", "pprof"] },
];

const experienceCardFiles = import.meta.glob<string>("/experience/*/card.json", { eager: true, query: "?raw", import: "default" });
const experienceContentFiles = import.meta.glob<string>("/experience/*/content.md", { eager: true, query: "?raw", import: "default" });
export const experiences = loadContentCollection(experienceCardFiles, experienceContentFiles, parseExperienceCard);

const writingCardFiles = import.meta.glob<string>("/writing/*/card.json", { eager: true, query: "?raw", import: "default" });
const writingContentFiles = import.meta.glob<string>("/writing/*/content.md", { eager: true, query: "?raw", import: "default" });
export const writings = loadContentCollection(writingCardFiles, writingContentFiles, parseWritingCard)
  .sort((left, right) => right.datePosted.localeCompare(left.datePosted));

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
  "/writings": "writing",
  "/contact": "contact",
};
