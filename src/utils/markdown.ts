import type { Experience, Project, Writing } from "../data/portfolio";

type JsonRecord = Record<string, unknown>;

function isJsonRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseCard(filePath: string, source: string): JsonRecord {
  let value: unknown;
  try {
    value = JSON.parse(source);
  } catch (error) {
    if (error instanceof SyntaxError) throw new Error(`${filePath}: invalid JSON: ${error.message}`);
    throw error;
  }
  if (!isJsonRecord(value)) throw new Error(`${filePath}: card.json must contain a JSON object.`);
  return value;
}

function requiredString(card: JsonRecord, key: string, filePath: string): string {
  const value = card[key];
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${filePath}: "${key}" must be a non-empty string.`);
  }
  return value.trim();
}

function rejectUnknownFields(card: JsonRecord, allowedFields: string[], filePath: string): void {
  const unknownField = Object.keys(card).find((key) => !allowedFields.includes(key));
  if (unknownField) throw new Error(`${filePath}: unknown card field "${unknownField}".`);
}

function getSlug(filePath: string): string {
  const slug = filePath.split("/").at(-2);
  if (!slug) throw new Error(`${filePath}: unable to determine the content folder name.`);
  return slug;
}

function getFilename(slug: string): string {
  return `${slug}/content.md`;
}

function requiredContent(filePath: string, content: string): string {
  if (!content.trim()) throw new Error(`${filePath}: content.md cannot be empty.`);
  return content.trim();
}

export function loadContentCollection<T>(
  cardFiles: Record<string, string>,
  contentFiles: Record<string, string>,
  parse: (cardPath: string, cardSource: string, content: string) => T,
): T[] {
  const cardPaths = new Set(Object.keys(cardFiles));
  for (const contentPath of Object.keys(contentFiles)) {
    const cardPath = contentPath.replace(/content\.md$/, "card.json");
    if (cardPath === contentPath) throw new Error(`${contentPath}: expected a content.md file.`);
    if (!cardPaths.has(cardPath)) throw new Error(`${contentPath}: matching card.json file was not found.`);
  }

  return Object.entries(cardFiles)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([cardPath, cardSource]) => {
      const contentPath = cardPath.replace(/card\.json$/, "content.md");
      if (contentPath === cardPath) throw new Error(`${cardPath}: expected a card.json file.`);
      const content = contentFiles[contentPath];
      if (content === undefined) throw new Error(`${cardPath}: matching content.md file was not found.`);
      return parse(cardPath, cardSource, content);
    });
}

export function parseProjectCard(cardPath: string, source: string, markdown: string): Project {
  const card = parseCard(cardPath, source);
  rejectUnknownFields(card, ["title", "summary", "technologies", "duration"], cardPath);
  const slug = getSlug(cardPath);
  const rawTechnologies = card.technologies;
  if (!Array.isArray(rawTechnologies)) {
    throw new Error(`${cardPath}: "technologies" must be an array of non-empty strings.`);
  }
  const technologies = rawTechnologies.map((technology) => {
    if (typeof technology !== "string" || !technology.trim()) {
      throw new Error(`${cardPath}: "technologies" must be an array of non-empty strings.`);
    }
    return technology.trim();
  });
  if (technologies.length === 0) throw new Error(`${cardPath}: "technologies" must contain at least one value.`);

  const duration = card.duration;
  if (!isJsonRecord(duration)) throw new Error(`${cardPath}: "duration" must be an object with "from" and "to" fields.`);
  rejectUnknownFields(duration, ["from", "to"], `${cardPath} duration`);
  return {
    slug,
    filename: getFilename(slug),
    title: requiredString(card, "title", cardPath),
    summary: requiredString(card, "summary", cardPath),
    technologies,
    duration: {
      from: requiredString(duration, "from", cardPath),
      to: requiredString(duration, "to", cardPath),
    },
    content: requiredContent(cardPath.replace(/card\.json$/, "content.md"), markdown),
  };
}

export function parseWritingCard(cardPath: string, source: string, markdown: string): Writing {
  const card = parseCard(cardPath, source);
  rejectUnknownFields(card, ["title", "summary", "datePosted"], cardPath);
  const slug = getSlug(cardPath);
  const datePosted = requiredString(card, "datePosted", cardPath);
  const dateParts = datePosted.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!dateParts) {
    throw new Error(`${cardPath}: "datePosted" must use YYYY-MM-DD format.`);
  }
  const [, year, month, day] = dateParts;
  const parsedDate = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
  if (parsedDate.toISOString().slice(0, 10) !== datePosted) {
    throw new Error(`${cardPath}: "datePosted" must be a valid calendar date.`);
  }

  return {
    slug,
    filename: getFilename(slug),
    title: requiredString(card, "title", cardPath),
    summary: requiredString(card, "summary", cardPath),
    datePosted,
    content: requiredContent(cardPath.replace(/card\.json$/, "content.md"), markdown),
  };
}

export function parseExperienceCard(cardPath: string, source: string, markdown: string): Experience {
  const card = parseCard(cardPath, source);
  rejectUnknownFields(card, ["role", "company", "duration", "summary"], cardPath);
  const slug = getSlug(cardPath);
  const duration = card.duration;
  if (!isJsonRecord(duration)) throw new Error(`${cardPath}: "duration" must be an object with "from" and "to" fields.`);
  rejectUnknownFields(duration, ["from", "to"], `${cardPath} duration`);

  return {
    slug,
    filename: getFilename(slug),
    role: requiredString(card, "role", cardPath),
    company: requiredString(card, "company", cardPath),
    duration: {
      from: requiredString(duration, "from", cardPath),
      to: requiredString(duration, "to", cardPath),
    },
    summary: requiredString(card, "summary", cardPath),
    content: requiredContent(cardPath.replace(/card\.json$/, "content.md"), markdown),
  };
}
