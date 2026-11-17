export type TagKind = "languages" | "frameworks" | "technologies";

export const tagKinds: readonly TagKind[] = ["languages", "frameworks", "technologies"];

export type Project = {
  readonly name: string;
  readonly description: string;
  readonly url: string;
  readonly updated: string;
  readonly languages: Readonly<Record<string, number>>;
  readonly frameworks: readonly string[];
  readonly technologies: readonly string[];
};

export type Catalogue = {
  readonly account: string;
  readonly colours: Readonly<Record<string, string>>;
  readonly projects: readonly Project[];
};

export function tagsOf(project: Project, kind: TagKind): readonly string[] {
  return kind === "languages" ? Object.keys(project.languages) : project[kind];
}

export function linesOf(project: Project): number {
  return Object.values(project.languages).reduce((sum, lines) => sum + lines, 0);
}

export function parseCatalogue(data: unknown): Catalogue {
  const root = record(data, "the file");
  const projects = list(root["projects"], "projects").map(parseProject);
  return { account: text(root["account"], "account"), colours: colourCodes(root["colours"], projects), projects };
}

function colourCodes(value: unknown, projects: readonly Project[]): Readonly<Record<string, string>> {
  const listed = record(value, "colours");
  const languages = new Set([...Object.keys(listed), ...projects.flatMap((project) => Object.keys(project.languages))]);
  return Object.fromEntries([...languages].map((language) => [language, colour(listed[language], language)]));
}

function colour(value: unknown, language: string): string {
  const code = typeof value === "string" ? value : "";
  return /^#[0-9a-f]{6}$/i.test(code) ? code : fail(`colours: ${language}`, "a colour as #rrggbb, e.g. #3572A5");
}

function parseProject(data: unknown, index: number): Project {
  const where = `project ${index + 1}`;
  const project = record(data, where);
  return {
    name: text(project["name"], `${where}: name`),
    description: text(project["description"], `${where}: description`),
    url: address(project["url"], `${where}: url`),
    updated: day(project["updated"], `${where}: updated`),
    languages: lineCounts(project["languages"], `${where}: languages`),
    frameworks: texts(project["frameworks"], `${where}: frameworks`),
    technologies: texts(project["technologies"], `${where}: technologies`),
  };
}

function fail(where: string, expected: string): never {
  throw new Error(`projects.json: ${where} must be ${expected}`);
}

function record(value: unknown, where: string): Readonly<Record<string, unknown>> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) fail(where, "an object");
  return Object.fromEntries(Object.entries(value));
}

function list(value: unknown, where: string): readonly unknown[] {
  return Array.isArray(value) ? value : fail(where, "a list");
}

function text(value: unknown, where: string): string {
  return typeof value === "string" ? value : fail(where, "a string");
}

function texts(value: unknown, where: string): readonly string[] {
  return list(value, where).map((item) => text(item, where));
}

function address(value: unknown, where: string): string {
  const url = text(value, where);
  return url.startsWith("https://") ? url : fail(where, "an https:// address");
}

function day(value: unknown, where: string): string {
  const date = text(value, where);
  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : fail(where, "a date as YYYY-MM-DD");
}

function lineCounts(value: unknown, where: string): Readonly<Record<string, number>> {
  const counts = Object.entries(record(value, where));
  for (const [, lines] of counts) {
    if (!Number.isInteger(lines) || Number(lines) < 0) fail(where, "a count of lines for each language");
  }
  return Object.fromEntries(counts.map(([language, lines]) => [language, Number(lines)]));
}
