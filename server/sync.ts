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
  readonly frameworks: Spellings;
  readonly technologies: Spellings;
};

type Spellings = ReadonlyMap<string, string>;

export type Repo = {
  readonly name: string;
  readonly description: string;
  readonly html_url: string;
  readonly pushed_at: string;
  readonly fork: boolean;
  readonly language: string;
  readonly topics: readonly string[];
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
    frameworks: spellings(root["frameworks"] ?? {}, "github.json: frameworks"),
    technologies: spellings(root["technologies"] ?? {}, "github.json: technologies"),
  };
}

function spellings(value: unknown, where: string): Spellings {
  return new Map(Object.entries(record(value, where)).map(([topic, tag]) => [topic, text(tag, `${where}: ${topic}`)]));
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
    topics: texts(repo["topics"] ?? [], `${where}: topics`),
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

function entryOf(repo: Repo, last: Kept | null): Entry {
  const before = last?.entries.find((entry) => entry.repo.name === repo.name);
  return { repo, counted: before?.counted ?? "", languages: before?.languages ?? {} };
}

async function read(settings: Settings, last: Kept | null): Promise<Kept | null> {
  try {
    const entries = (await githubRepos(settings.account)).map((repo) => entryOf(repo, last));
    return { read: new Date().toISOString(), entries };
  } catch (error) {
    console.error("The repositories could not be read from GitHub:", error);
    return null;
  }
}

function uncountedIn(settings: Settings, kept: Kept | null): Entry[] {
  return (kept?.entries ?? []).filter((entry) => shown(settings, entry.repo) && entry.counted !== entry.repo.pushed_at);
}

async function counted(entry: Entry, count: Count): Promise<Entry | null> {
  const languages = await count(entry.repo).catch((error: unknown) => {
    console.error(`The lines of ${entry.repo.name} could not be counted:`, error);
    return null;
  });
  return languages === null ? null : { ...entry, counted: entry.repo.pushed_at, languages };
}

function withEntry(kept: Kept, changed: Entry): Kept {
  return { ...kept, entries: kept.entries.map((entry) => entry.repo.name === changed.repo.name ? changed : entry) };
}

function tagged({ repo, languages }: Entry): Lines {
  return Object.keys(languages).length > 0 || repo.language === "" ? languages : { [repo.language]: 0 };
}

function spelled(topics: readonly string[], spelling: Spellings): string[] {
  return topics.flatMap((topic) => spelling.get(topic) ?? []);
}

function projectOf(settings: Settings, entry: Entry): Project {
  const { repo } = entry;
  return {
    name: repo.name,
    description: repo.description,
    url: repo.html_url,
    updated: repo.pushed_at.slice(0, 10),
    languages: tagged(entry),
    frameworks: spelled(repo.topics, settings.frameworks),
    technologies: spelled(repo.topics, settings.technologies),
  };
}

function catalogueOf(settings: Settings, kept: Kept): Catalogue {
  const entries = kept.entries.filter((entry) => shown(settings, entry.repo));
  const projects = entries.map((entry) => projectOf(settings, entry));
  return { account: settings.account, colours: settings.colours, projects };
}

type Keeper = { kept: Kept | null; readonly keep: (fresh: Kept) => Promise<void> };

function keeperOf(store: Store): Keeper {
  const keeper: Keeper = {
    kept: store.first,
    keep: async (fresh) => {
      await store.save(fresh);
      keeper.kept = fresh;
    },
  };
  return keeper;
}

function stale(kept: Kept | null): boolean {
  return kept === null || Date.now() - Date.parse(kept.read) >= dayMs;
}

async function relisted(settings: Settings, keeper: Keeper): Promise<void> {
  const fresh = await read(settings, keeper.kept);
  if (fresh !== null) await keeper.keep(fresh);
}

async function countAll(settings: Settings, count: Count, keeper: Keeper): Promise<void> {
  for (const entry of uncountedIn(settings, keeper.kept)) {
    const done = await counted(entry, count);
    if (done !== null && keeper.kept !== null) await keeper.keep(withEntry(keeper.kept, done));
  }
}

export function synced(settings: Settings, count: Count, store: Store): Load<Catalogue> {
  const keeper = keeperOf(store);
  let busy: Promise<void> | null = null;
  let listing: Promise<void> = Promise.resolve();
  let started = false;
  const sync = () => {
    started = true;
    listing = stale(keeper.kept) ? relisted(settings, keeper) : Promise.resolve();
    busy = listing.then(() => countAll(settings, count, keeper)).finally(() => {
      busy = null;
    });
  };
  return async () => {
    if (busy === null && (!started || stale(keeper.kept))) sync();
    if (keeper.kept === null) await listing;
    return keeper.kept === null ? null : catalogueOf(settings, keeper.kept);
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

export function splitLines(total: number, bytes: Lines, main: string): Lines {
  const all = Object.values(bytes).reduce((sum, size) => sum + size, 0);
  if (all === 0) return main === "" ? {} : { [main]: total };
  const split = Object.entries(bytes).toSorted(([, a], [, b]) => b - a)
    .map(([language, size]): [string, number] => [language, Math.floor((total * size) / all)]);
  const rest = total - split.reduce((sum, [, lines]) => sum + lines, 0);
  return Object.fromEntries(split.map(([language, lines], index) => [language, index === 0 ? lines + rest : lines]));
}

function linesIn(counted: unknown, repo: Repo, bytes: Lines): Lines {
  const lines = field(counted, "lines");
  return Number.isInteger(lines) ? splitLines(Number(lines), bytes, repo.language) : {};
}

async function languageBytes(account: string, repo: Repo): Promise<Lines> {
  const url = `https://api.github.com/repos/${encodeURIComponent(account)}/${encodeURIComponent(repo.name)}/languages`;
  return lineCounts(JSON.parse(await githubPage(url)), `The languages of ${repo.name}`);
}

export async function klocCounter(folder: string, account: string): Promise<Count> {
  const counter: unknown = await import(pathToFileURL(resolve(folder, "src/count.js")).href);
  const countRepository = field(counter, "countRepository");
  if (typeof countRepository !== "function") throw new Error(`${folder} has no countRepository in src/count.js.`);
  const progress = (): void => undefined;
  return async (repo) => linesIn(await countRepository(fetch, { owner: account, repo: repo.name }, progress), repo,
    await languageBytes(account, repo));
}
