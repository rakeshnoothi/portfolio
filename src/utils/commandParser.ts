import { buildResumeContent, filesystemEntries } from "../data/filesystem";
import { experiences, profile, projects, skills, socials, writings } from "../data/portfolio";

export type CommandResult = {
  output: string;
  route?: string;
  clear?: boolean;
  openProject?: string;
  download?: {
    url: string;
    filename: string;
  };
};

const routeFor = (value: string) => {
  const section = value.replace(/^\.?\//, "").replace(/\/$/, "");
  if (section === "" || section === "~" || section === "..") return "/";
  const routes: Record<string, string> = {
    projects: "/projects",
    skills: "/skills",
    experience: "/experience",
    writing: "/writings",
    writings: "/writings",
    contact: "/contact",
  };
  return routes[section];
};

const formatExperience = (experience: (typeof experiences)[number]) =>
  `${experience.role} — ${experience.company} (${experience.duration.from} – ${experience.duration.to})\n${experience.summary}\n\n${experience.content}`;

export function parseCommand(raw: string, cwd: string): CommandResult {
  const input = raw.trim();
  if (!input) return { output: "" };
  const [command, ...args] = input.split(/\s+/);
  const target = args.join(" ");

  switch (command.toLowerCase()) {
    case "help":
      return {
        output: "help  ls [-la]  cd <section>  cat <file>  open <project>  download resume  blog list  whoami  clear\n↑ / ↓ history · Tab autocomplete · Esc focus prompt\nSections: projects, skills, experience, writing, contact",
      };
    case "ls":
      if (target.includes("projects")) return { output: projects.map((project) => `${project.slug}/`).join("\n") };
      if (target.includes("experience")) return { output: experiences.map((experience) => `${experience.slug}/`).join("\n") || "No experience records" };
      if (cwd === "~") return { output: filesystemEntries.join("   ") };
      if (cwd === "projects") return { output: projects.map((project) => `${project.slug}/`).join("\n") };
      if (cwd === "skills") return { output: "skills.json" };
      if (cwd === "experience") return { output: experiences.map((experience) => `${experience.slug}/`).join("\n") || "No experience records" };
      if (cwd === "writing" || cwd === "writings") return { output: writings.length ? writings.map((writing) => `${writing.slug}/`).join("\n") : "No posts yet" };
      if (cwd === "contact") return { output: "contact.json" };
      return { output: "README.md" };
    case "cd": {
      if (!target || target === "~" || target === "..") return { output: "", route: "/" };
      const route = routeFor(target);
      return route
        ? { output: `navigated to ${target.replace(/\/$/, "")}`, route }
        : { output: `cd: no such directory: ${target}` };
    }
    case "cat": {
      if (!target) return { output: "cat: missing file operand" };
      if (target === "skills.json" || target === "./skills.json") return { output: JSON.stringify(skills, null, 2) };
      if (target === "contact.json" || target === "./contact.json") {
        return { output: JSON.stringify({ name: profile.name, location: profile.location, socials }, null, 2) };
      }
      if (target === "blog.md" || target === "./blog.md") return { output: writings.length ? writings.map((writing) => `${writing.title}\n${writing.summary}`).join("\n\n") : "No posts published yet. New writing is in progress." };
      if (target === "resume.pdf" || target === "./resume.pdf") return { output: 'Binary PDF file. Run "download resume" or use the download_resume.pdf button to download it.' };
      if (target === "--resume") return { output: buildResumeContent(experiences) };
      if (target === "resume.md" || target === "./resume.md") return { output: buildResumeContent(experiences) };
      const normalizedTarget = target
        .replace(/^\.\//, "")
        .replace(/^(projects|writing|experience)\//, "")
        .replace(/\/content\.md$/, "")
        .replace(/\/$/, "");
      const project = projects.find((item) => item.slug === normalizedTarget || item.filename === target);
      if (project) return { output: `${project.title}\n${project.content}\n\nTechnologies: ${project.technologies.join(" · ")}\nDuration: ${project.duration.from} – ${project.duration.to}` };
      const experience = experiences.find((item) => item.slug === normalizedTarget || item.filename === target);
      if (experience) return { output: formatExperience(experience) };
      const writing = writings.find((item) => item.slug === normalizedTarget || item.filename === target);
      if (writing) return { output: `${writing.title}\n\n${writing.content}` };
      return { output: `cat: ${target}: No such file` };
    }
    case "open": {
      const project = projects.find((item) => item.slug === target);
      return project
        ? { output: `opening ${project.title}`, openProject: project.slug }
        : { output: `open: project not found: ${target}` };
    }
    case "whoami":
      return { output: `${profile.name} — ${profile.role}\nBackend engineer focused on real-time Go services and distributed systems.` };
    case "clear":
      return { output: "", clear: true };
    case "curl":
      return { output: "Contact endpoint is ready. Submit the form below to send a message." };
    case "download":
      if (target.toLowerCase() === "resume" || target.toLowerCase() === "resume.pdf") {
        return {
          output: "Downloading resume PDF...",
          download: { url: profile.resumeUrl, filename: profile.resumeFilename },
        };
      }
      return { output: target ? `download: unsupported file: ${target}` : 'download: usage: "download resume"' };
    case "blog":
      return { output: writings.length ? writings.map((writing) => `${writing.datePosted}  ${writing.slug}\n${writing.title}\n${writing.summary}`).join("\n\n") : "No posts published yet. New writing is in progress." };
    case "pwd":
      return { output: cwd === "~" ? "~/portfolio-site" : `~/portfolio-site/${cwd}` };
    default:
      return { output: `zsh: command not found: ${command}. Try "help" to see available commands.` };
  }
}

export function getCompletions(input: string): string[] {
  const trimmed = input.trimStart();
  const [command = "", partial = ""] = trimmed.split(/\s+/);
  if (!trimmed.includes(" ")) return ["help", "ls", "cd", "cat", "open", "download", "whoami", "clear", "pwd", "blog"].filter((item) => item.startsWith(command));
  if (command === "cd") return ["projects", "skills", "experience", "writing", "contact", ".."].filter((item) => item.startsWith(partial));
  if (command === "cat") return ["skills.json", "contact.json", "blog.md", "resume.md", "resume.pdf", "--resume", ...projects.map((item) => item.slug), ...experiences.map((item) => item.slug), ...writings.map((item) => item.slug)].filter((item) => item.startsWith(partial));
  if (command === "download") return ["resume", "resume.pdf"].filter((item) => item.startsWith(partial));
  if (command === "open") return projects.map((item) => item.slug).filter((item) => item.startsWith(partial));
  return [];
}
