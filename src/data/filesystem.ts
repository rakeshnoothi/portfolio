import type { Experience } from "./portfolio";

export const filesystemEntries = [
  "projects/",
  "skills.json",
  "experience/",
  "writing/",
  "contact.json",
  "resume.md",
];

export function buildResumeContent(experiences: readonly Experience[]): string {
  const experienceContent = experiences.length
    ? experiences.map(({ role, company, duration, summary }) => `${role}, ${company} (${duration.from} – ${duration.to})\n${summary}`).join("\n\n")
    : "No professional experience listed.";

  return `# Rakesh Noothi
Backend Software Engineer | Golang Developer
Pune, Maharashtra, India · 1+ year of experience

Backend engineer building real-time, high-volume production systems.

Core: Go · Kafka · Redis · PostgreSQL · PostGIS · Go Fiber · REST APIs
Focus: Microservices · Distributed Systems · Real-Time Data · Reliability

Experience:
${experienceContent}
Education: B.Tech. Electrical and Electronics Engineering, Vaagdevi College of Engineering (2020 – 2024)

Download the PDF with \`download resume\`.`;
}
