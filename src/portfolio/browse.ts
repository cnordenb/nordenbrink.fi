import { linesOf, tagKinds, tagsOf, type Project, type TagKind } from "./catalogue.ts";

export type SortKey = "updated" | "name" | "size";

export type Filters = Readonly<Record<TagKind, ReadonlySet<string>>>;

export type View = {
  readonly query: string;
  readonly filters: Filters;
  readonly sort: SortKey;
};

export const noFilters: Filters = { languages: new Set(), frameworks: new Set(), technologies: new Set() };

export const firstView: View = { query: "", filters: noFilters, sort: "size" };

const leastLines = 500;

const sortKeys: readonly SortKey[] = ["updated", "name", "size"];

export function isSortKey(value: string): value is SortKey {
  return sortKeys.some((key) => key === value);
}

function byName(a: Project, b: Project): number {
  return a.name.localeCompare(b.name, "en", { sensitivity: "base" });
}

const orders: Readonly<Record<SortKey, (a: Project, b: Project) => number>> = {
  updated: (a, b) => b.updated.localeCompare(a.updated) || byName(a, b),
  name: byName,
  size: (a, b) => linesOf(b) - linesOf(a) || byName(a, b),
};

function allTags(project: Project): string[] {
  return tagKinds.flatMap((kind) => tagsOf(project, kind));
}

function tagMatches(tag: string, query: string): boolean {
  const words = tag.toLowerCase().split(/[\s./-]+/);
  return tag.toLowerCase().startsWith(query) || words.some((word) => word.startsWith(query));
}

function matchesQuery(project: Project, query: string): boolean {
  const wanted = query.trim().toLowerCase();
  return wanted === "" || allTags(project).some((tag) => tagMatches(tag, wanted));
}

function passesFilters(project: Project, filters: Filters): boolean {
  return tagKinds.every((kind) => {
    const chosen = filters[kind];
    return chosen.size === 0 || tagsOf(project, kind).some((tag) => chosen.has(tag));
  });
}

export function browse(projects: readonly Project[], view: View): Project[] {
  return projects
    .filter((project) => linesOf(project) >= leastLines)
    .filter((project) => matchesQuery(project, view.query) && passesFilters(project, view.filters))
    .toSorted(orders[view.sort]);
}

export function tagOptions(projects: readonly Project[]): Readonly<Record<TagKind, readonly string[]>> {
  const options = (kind: TagKind) => [...new Set(projects.flatMap((project) => tagsOf(project, kind)))].toSorted();
  return { languages: options("languages"), frameworks: options("frameworks"), technologies: options("technologies") };
}
