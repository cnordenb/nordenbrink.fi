import { address, fail, list, matching, record, text, texts } from "../fields.ts";

export type TagKind = "languages" | "frameworks" | "technologies";

export const tagKinds: readonly TagKind[] = ["languages", "frameworks", "technologies"];

export type Lines = Readonly<Record<string, number>>;

export type Project = {
  readonly name: string;
  readonly description: string;
  readonly url: string;
  readonly updated: string;
  readonly languages: Lines;
  readonly frameworks: readonly string[];
  readonly technologies: readonly string[];
};

export type Catalogue = {
  readonly account: string;
  readonly colours: Readonly<Record<string, string>>;
  readonly projects: readonly Project[];
};

const leastShare = 0.05;
const mostLanguages = 3;

export function linesOf(project: Project): number {
  return Object.values(project.languages).reduce((sum, lines) => sum + lines, 0);
}

function mainLanguages(project: Project): string[] {
  const least = leastShare * linesOf(project);
  return Object.entries(project.languages).filter(([, lines]) => lines >= least)
    .toSorted(([, a], [, b]) => b - a).slice(0, mostLanguages).map(([language]) => language);
}

export function tagsOf(project: Project, kind: TagKind): readonly string[] {
  return kind === "languages" ? mainLanguages(project) : project[kind];
}

export function parseCatalogue(data: unknown): Catalogue {
  const root = record(data, "The catalogue");
  return {
    account: text(root["account"], "The catalogue: account"),
    colours: colourCodes(root["colours"], "The catalogue: colours"),
    projects: list(root["projects"], "The catalogue: projects").map(parseProject),
  };
}

export function colourCodes(value: unknown, where: string): Readonly<Record<string, string>> {
  const colour = "a colour as #rrggbb, e.g. #3572A5";
  return Object.fromEntries(Object.entries(record(value, where)).map(([language, code]) =>
    [language, matching(code, `${where}: ${language}`, /^#[0-9a-f]{6}$/i, colour)]));
}

function parseProject(data: unknown, index: number): Project {
  const where = `The catalogue: project ${index + 1}`;
  const project = record(data, where);
  return {
    name: text(project["name"], `${where}: name`),
    description: text(project["description"], `${where}: description`),
    url: address(project["url"], `${where}: url`),
    updated: matching(project["updated"], `${where}: updated`, /^\d{4}-\d{2}-\d{2}$/, "a date as YYYY-MM-DD"),
    languages: lineCounts(project["languages"], `${where}: languages`),
    frameworks: texts(project["frameworks"], `${where}: frameworks`),
    technologies: texts(project["technologies"], `${where}: technologies`),
  };
}

export function lineCounts(value: unknown, where: string): Lines {
  const counts = Object.entries(record(value, where));
  for (const [, lines] of counts) {
    if (!Number.isInteger(lines) || Number(lines) < 0) fail(where, "a count of lines for each language");
  }
  return Object.fromEntries(counts.map(([language, lines]) => [language, Number(lines)]));
}
