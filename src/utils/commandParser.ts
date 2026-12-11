import { filesystemEntries, resumeContent } from "../data/filesystem";
import { openSource, profile, projects, skills, writings } from "../data/portfolio";

export type CommandResult = {
  output: string;
  route?: string;
  clear?: boolean;
  openProject?: string;
};

const routeFor = (value: string) => {
  const section = value.replace(/^\.?\//, "").replace(/\/$/, "");
  if (section === "" || section === "~" || section === "..") return "/";
  const routes: Record<string, string> = {
    projects: "/projects",
    skills: "/skills",
    writings: "/writings",
    "personal-work": "/personal",
    personal: "/personal",
    contact: "/contact",
  };
  return routes[section];
};

export function parseCommand(raw: string, cwd: string): CommandResult {
  const input = raw.trim();
  if (!input) return { output: "" };
  const [command, ...args] = input.split(/\s+/);
  const target = args.join(" ");

  switch (command.toLowerCase()) {
    case "help":
      return {
        output: "help  ls [-la]  cd <section>  cat <file>  open <project>  whoami  clear\n↑ / ↓ history · Tab autocomplete · Esc focus prompt",
      };
    case "ls":
      return {
        output: target.includes("projects")
          ? projects.map((project) => project.filename).join("\n")
          : target.includes("personal-work")
            ? openSource.map((item) => item.name).join("\n")
            : cwd === "~"
          ? filesystemEntries.join("   ")
          : cwd === "projects"
            ? projects.map((project) => project.filename).join("\n")
            : cwd === "writings"
              ? writings.map((post) => post.slug).join("\n")
              : cwd === "personal-work"
                ? openSource.map((item) => item.name).join("\n")
                : "README.md",
      };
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
      if (target === "resume.md" || target === "./resume.md") return { output: resumeContent };
      const project = projects.find((item) => item.slug === target || item.filename === target);
      if (project) return { output: `${project.title}\n${project.detail}\n\nStack: ${project.tags.join(" · ")}\nImpact: ${project.metric}` };
      const post = writings.find((item) => item.slug === target);
      if (post) return { output: `${post.title}\n\nA field note by Alex Morgan on building thoughtful, maintainable frontend systems.` };
      return { output: `cat: ${target}: No such file` };
    }
    case "open": {
      const project = projects.find((item) => item.slug === target);
      return project
        ? { output: `opening ${project.title}`, openProject: project.slug }
        : { output: `open: project not found: ${target}` };
    }
    case "whoami":
      return { output: `${profile.name} — ${profile.role}\n${profile.years} years building thoughtful React platforms and design systems.` };
    case "clear":
      return { output: "", clear: true };
    case "blog":
      return { output: writings.map((post) => `${post.date}  ${post.slug}\n           ${post.title}`).join("\n\n") };
    case "curl":
      return { output: "Contact endpoint is ready. Submit the form below to send a message." };
    case "pwd":
      return { output: cwd === "~" ? "~/portfolio-site" : `~/portfolio-site/${cwd}` };
    default:
      return { output: `zsh: command not found: ${command}. Try "help" to see available commands.` };
  }
}

export function getCompletions(input: string): string[] {
  const trimmed = input.trimStart();
  const [command = "", partial = ""] = trimmed.split(/\s+/);
  if (!trimmed.includes(" ")) return ["help", "ls", "cd", "cat", "open", "whoami", "clear", "blog", "pwd"].filter((item) => item.startsWith(command));
  if (command === "cd") return ["projects", "skills", "writings", "personal-work", "contact", ".."].filter((item) => item.startsWith(partial));
  if (command === "cat") return ["skills.json", "resume.md", ...projects.map((item) => item.filename), ...writings.map((item) => item.slug)].filter((item) => item.startsWith(partial));
  if (command === "open") return projects.map((item) => item.slug).filter((item) => item.startsWith(partial));
  return [];
}
