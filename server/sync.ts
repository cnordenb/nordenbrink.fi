import { readFileSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { address, field, list, matching, record, text, texts } from "../src/fields.ts";
import { colourCodes, lineCounts, type Catalogue, type Lines, type Project } from "../src/portfolio/catalogue.ts";
import { githubPage, type Load } from "./github.ts";

export type Settings = {
  readonly account: string;
  readonly hidden: ReadonlySet<string>;
  readonly codeGraph: string;
  readonly colours: Readonly<Record<string, string>>;
};

export type Repo = {
  readonly name: string;
  readonly description: string;
  readonly html_url: string;
  readonly pushed_at: string;
  readonly fork: boolean;
  readonly language: string;
};

export type Entry = { readonly repo: Repo; readonly counted: string; readonly languages: Lines };

export type Kept = { readonly read: string; readonly entries: readonly Entry[] };

export type Count = (repo: Repo) => Promise<Lines | null>;

export type Store = { readonly first: Kept | null; readonly save: (kept: Kept) => Promise<void> };

const dayMs = 24 * 60 * 60 * 1000;
const perPage = 100;

export const uncounted: Count = async () => null;

export const noStore: Store = { first: null, save: async () => undefined };

export function parseSettings(data: unknown): Settings {
  const root = record(data, "github.json");
  return {
    account: text(root["account"], "github.json: account"),
    hidden: new Set(texts(root["hidden"], "github.json: hidden")),
    codeGraph: address(root["codeGraph"], "github.json: codeGraph"),
    colours: colourCodes(root["colours"], "github.json: colours"),
  };
}

function time(value: unknown, where: string): string {
  return matching(value, where, /^\d{4}-\d{2}-\d{2}T/, "a time as YYYY-MM-DDThh:mm:ssZ");
}

export function parseRepo(data: unknown, index: number): Repo {
  const where = `repository ${index + 1}`;
  const repo = record(data, where);
  return {
    name: text(repo["name"], `${where}: name`),
    description: text(repo["description"] ?? "", `${where}: description`),
    html_url: address(repo["html_url"], `${where}: html_url`),
    pushed_at: time(repo["pushed_at"], `${where}: pushed_at`),
    fork: repo["fork"] === true,
    language: text(repo["language"] ?? "", `${where}: language`),
  };
}

function parseEntry(data: unknown, index: number): Entry {
  return {
    repo: parseRepo(field(data, "repo"), index),
    counted: text(field(data, "counted"), `repository ${index + 1}: counted`),
    languages: lineCounts(field(data, "languages"), `repository ${index + 1}: languages`),
  };
}

async function githubRepos(account: string): Promise<Repo[]> {
  const repos: Repo[] = [];
  for (let page = 1; repos.length === (page - 1) * perPage; page++) {
    const url = `https://api.github.com/users/${encodeURIComponent(account)}/repos?type=owner&per_page=${perPage}`;
    repos.push(...list(JSON.parse(await githubPage(`${url}&page=${page}`)), "GitHub's repositories").map(parseRepo));
  }
  return repos;
}

function shown(settings: Settings, repo: Repo): boolean {
  return !repo.fork && !settings.hidden.has(repo.name);
}

async function entryOf(repo: Repo, before: Entry | undefined, count: Count): Promise<Entry> {
  const kept = { repo, counted: before?.counted ?? "", languages: before?.languages ?? {} };
  if (kept.counted === repo.pushed_at) return kept;
  const languages = await count(repo).catch((error: unknown) => {
    console.error(`The lines of ${repo.name} could not be counted:`, error);
    return null;
  });
  return languages === null ? kept : { repo, counted: repo.pushed_at, languages };
}

async function read(settings: Settings, count: Count, last: Kept | null): Promise<Kept | null> {
  try {
    const entries: Entry[] = [];
    for (const repo of await githubRepos(settings.account)) {
      const before = last?.entries.find((entry) => entry.repo.name === repo.name);
      entries.push(await entryOf(repo, before, shown(settings, repo) ? count : uncounted));
    }
    return { read: new Date().toISOString(), entries };
  } catch (error) {
    console.error("The repositories could not be read from GitHub:", error);
    return null;
  }
}

function projectOf({ repo, languages }: Entry): Project {
  return {
    name: repo.name,
    description: repo.description,
    url: repo.html_url,
    updated: repo.pushed_at.slice(0, 10),
    languages,
    frameworks: [],
    technologies: [],
  };
}

function catalogueOf(settings: Settings, kept: Kept): Catalogue {
  const entries = kept.entries.filter((entry) => shown(settings, entry.repo));
  return { account: settings.account, colours: settings.colours, projects: entries.map(projectOf) };
}

export function synced(settings: Settings, count: Count, store: Store): Load<Catalogue> {
  let kept = store.first;
  return async () => {
    if (kept === null || Date.now() - Date.parse(kept.read) >= dayMs) {
      const fresh = await read(settings, count, kept);
      if (fresh !== null) await store.save(fresh);
      kept = fresh ?? kept;
    }
    return kept === null ? null : catalogueOf(settings, kept);
  };
}

function keptIn(file: string): Kept | null {
  try {
    const data: unknown = JSON.parse(readFileSync(file, "utf8"));
    const entries = list(field(data, "entries"), "entries").map(parseEntry);
    return { read: time(field(data, "read"), "read"), entries };
  } catch {
    return null;
  }
}

export function fileStore(file: string): Store {
  const save = (kept: Kept) => writeFile(file, JSON.stringify(kept)).catch((error: unknown) => {
    console.error(`${file} could not be written:`, error);
  });
  return { first: keptIn(file), save };
}

function linesIn(counted: unknown, repo: Repo): Lines {
  const lines = field(counted, "lines");
  return repo.language !== "" && Number.isInteger(lines) ? { [repo.language]: Number(lines) } : {};
}

export async function klocCounter(folder: string, account: string): Promise<Count> {
  const counter: unknown = await import(pathToFileURL(resolve(folder, "src/count.js")).href);
  const countRepository = field(counter, "countRepository");
  if (typeof countRepository !== "function") throw new Error(`${folder} has no countRepository in src/count.js.`);
  const progress = (): void => undefined;
  return async (repo) => linesIn(await countRepository(fetch, { owner: account, repo: repo.name }, progress), repo);
}
