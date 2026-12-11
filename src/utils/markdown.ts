import type { Project, Writing } from "../data/portfolio";

type ParsedMarkdown = {
  metadata: Record<string, string>;
  content: string;
};

function parseMarkdown(filePath: string, source: string): ParsedMarkdown {
  const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!frontmatter) throw new Error(`${filePath}: expected YAML frontmatter between --- markers.`);

  const metadata: Record<string, string> = {};
  for (const [index, rawLine] of frontmatter[1].split(/\r?\n/).entries()) {
    const line = rawLine.trim();
    if (!line) continue;
    const separator = line.indexOf(":");
    if (separator <= 0) throw new Error(`${filePath}:${index + 2}: expected a key: value frontmatter entry.`);
    const key = line.slice(0, separator).trim();
    const value = line.slice(separator + 1).trim().replace(/^["'](.*)["']$/, "$1");
    if (metadata[key] !== undefined) throw new Error(`${filePath}:${index + 2}: duplicate frontmatter key "${key}".`);
    metadata[key] = value;
  }

  return { metadata, content: source.slice(frontmatter[0].length).trim() };
}

function required(metadata: Record<string, string>, key: string, filePath: string) {
  const value = metadata[key]?.trim();
  if (!value) throw new Error(`${filePath}: missing required frontmatter field "${key}".`);
  return value;
}

function getFileName(filePath: string) {
  const name = filePath.split("/").at(-1);
  if (!name) throw new Error(`Unable to determine Markdown filename from "${filePath}".`);
  return name;
}

function isProjectDiagram(value: string): value is Project["diagram"] {
  return value === "pipeline" || value === "gateway" || value === "tender";
}

export function parseProjectMarkdown(filePath: string, source: string): Project {
  const { metadata, content } = parseMarkdown(filePath, source);
  const diagram = required(metadata, "diagram", filePath);
  if (!isProjectDiagram(diagram)) throw new Error(`${filePath}: diagram must be pipeline, gateway, or tender.`);
  const tags = required(metadata, "tags", filePath).split(",").map((tag) => tag.trim()).filter(Boolean);
  if (!tags.length) throw new Error(`${filePath}: tags must contain at least one value.`);
  if (!content) throw new Error(`${filePath}: Markdown project content cannot be empty.`);

  return {
    slug: required(metadata, "slug", filePath),
    filename: getFileName(filePath),
    title: required(metadata, "title", filePath),
    description: required(metadata, "description", filePath),
    content,
    tags,
    metric: required(metadata, "metric", filePath),
    diagram,
  };
}

export function parseWritingMarkdown(filePath: string, source: string): Writing {
  const { metadata, content } = parseMarkdown(filePath, source);
  if (!content) throw new Error(`${filePath}: Markdown writing content cannot be empty.`);
  return {
    slug: required(metadata, "slug", filePath),
    title: required(metadata, "title", filePath),
    date: required(metadata, "date", filePath),
    excerpt: required(metadata, "excerpt", filePath),
    content,
  };
}
