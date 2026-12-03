import { linesOf, parseCatalogue, tagKinds, tagsOf, type Catalogue, type Project, type TagKind } from "./catalogue.ts";
import { browse, isSortKey, noFilters, tagOptions, type Filters, type View } from "./browse.ts";
import { colourOf, formatKloc, klocStats, languageShares, largestOf, latestOf, parseCodeDays, stackOf, type CodeDay,
  type Share, type Stacked } from "./overview.ts";
import { contributions, parseCalendar, type Calendar } from "./calendar.ts";
import { codeGraph, commitGraph, lineCount, percent, pieChart, type Size } from "./charts.ts";
import { attachScrollbar } from "./scrollbar.ts";

const refreshMs = 5 * 60 * 1000;
const kindNames: Readonly<Record<TagKind, string>> = {
  languages: "Languages",
  frameworks: "Frameworks",
  technologies: "Technologies",
};

function byId<T extends HTMLElement>(id: string, type: new () => T): T {
  const found = document.getElementById(id);
  if (!(found instanceof type)) throw new Error(`The page has no #${id}.`);
  return found;
}

function make<K extends keyof HTMLElementTagNameMap>(tag: K, className = "", text = ""): HTMLElementTagNameMap[K] {
  const made = document.createElement(tag);
  if (className) made.className = className;
  if (text) made.textContent = text;
  return made;
}

const stackShown = 4;

function dayOf(project: Project): string {
  return project.updated.split("-").reverse().join(".");
}

const languageIcons: Readonly<Record<string, string>> = {
  C: "c", "C++": "cpp", JavaScript: "javascript", TypeScript: "typescript", CSS: "css", HTML: "html",
  Python: "python", Kotlin: "kotlin", Rust: "rust", Go: "go",
};

function tagOf(kind: TagKind, tag: string): HTMLSpanElement {
  const icon = kind === "languages" ? languageIcons[tag] : undefined;
  if (icon === undefined) return make("span", "tag", tag);
  const shown = make("span", "tag icon", tag);
  const logo = make("img");
  logo.src = `languages.svg#${icon}`;
  logo.alt = "";
  shown.append(logo);
  return shown;
}

function projectFoot(project: Project): HTMLDivElement {
  const foot = make("div", "foot");
  const tags = make("p", "tags");
  tags.append(...tagKinds.flatMap((kind) => tagsOf(project, kind).map((tag) => tagOf(kind, tag))));
  foot.append(tags, make("span", "date", `Last commit ${dayOf(project)}`));
  return foot;
}

function projectItem(project: Project): HTMLLIElement {
  const item = make("li", "project");
  const heading = make("h2");
  const link = make("a", "", project.name);
  link.href = project.url;
  link.target = "_blank";
  link.rel = "noopener";
  link.setAttribute("aria-describedby", "new-tab");
  link.append(make("span", "gh"));
  heading.append(link);
  item.append(heading, make("span", "kloc", `${formatKloc(linesOf(project) / 1000)} KLOC`));
  if (project.description) item.append(make("p", "description", project.description));
  item.append(projectFoot(project));
  return item;
}

function showProjects(projects: readonly Project[]): void {
  byId("projects", HTMLUListElement).replaceChildren(...projects.map(projectItem));
  const count = projects.length;
  byId("count", HTMLParagraphElement).textContent = `${count} ${count === 1 ? "project" : "projects"}`;
}

function checkbox(kind: TagKind, tag: string): HTMLLabelElement {
  const label = make("label");
  const box = make("input");
  box.type = "checkbox";
  box.value = tag;
  box.dataset["kind"] = kind;
  label.append(box, tag);
  return label;
}

function filterGroups(projects: readonly Project[]): HTMLFieldSetElement[] {
  const options = tagOptions(projects);
  return tagKinds.filter((kind) => options[kind].length > 0).map((kind) => {
    const group = make("fieldset");
    group.append(make("legend", "", kindNames[kind]), ...options[kind].map((tag) => checkbox(kind, tag)));
    return group;
  });
}

function chosenFilters(popup: HTMLElement): Filters {
  const chosen = (kind: TagKind) => {
    const boxes = popup.querySelectorAll<HTMLInputElement>(`input[data-kind="${kind}"]:checked`);
    return new Set([...boxes].map((box) => box.value));
  };
  return { languages: chosen("languages"), frameworks: chosen("frameworks"), technologies: chosen("technologies") };
}

function setupBrowse(catalogue: Catalogue): void {
  let view: View = { query: "", filters: noFilters, sort: "updated" };
  const update = (change: Partial<View>) => {
    view = { ...view, ...change };
    showProjects(browse(catalogue.projects, view));
  };
  const search = byId("search", HTMLInputElement);
  const sort = byId("sort", HTMLSelectElement);
  const popup = byId("filters", HTMLDivElement);
  attachScrollbar(byId("projects", HTMLUListElement), byId("scrollbar", HTMLDivElement), byId("thumb", HTMLDivElement));
  search.addEventListener("input", () => update({ query: search.value }));
  sort.addEventListener("change", () => isSortKey(sort.value) && update({ sort: sort.value }));
  popup.append(...filterGroups(catalogue.projects));
  popup.addEventListener("change", () => update({ filters: chosenFilters(popup) }));
  update({});
}

function setupPopup(): void {
  const button = byId("filters-button", HTMLButtonElement);
  const popup = byId("filters", HTMLDivElement);
  const holder = popup.parentElement ?? document.body;
  const show = (open: boolean) => {
    popup.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
  };
  button.addEventListener("click", () => show(popup.hidden !== false));
  holder.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || popup.hidden) return;
    show(false);
    button.focus();
  });
  document.addEventListener("click", (event) => {
    if (event.target instanceof Node && !holder.contains(event.target)) show(false);
  });
}

function setupTabs(onOverview: () => void): void {
  const browseTab = byId("tab-browse", HTMLButtonElement);
  const overviewTab = byId("tab-overview", HTMLButtonElement);
  const choose = (chosen: HTMLButtonElement) => {
    for (const tab of [browseTab, overviewTab]) {
      tab.setAttribute("aria-selected", String(tab === chosen));
      tab.tabIndex = tab === chosen ? 0 : -1;
      byId(tab.getAttribute("aria-controls") ?? "", HTMLElement).hidden = tab !== chosen;
    }
    if (chosen === overviewTab) onOverview();
  };
  for (const [tab, other] of [[browseTab, overviewTab], [overviewTab, browseTab]] as const) {
    tab.addEventListener("click", () => choose(tab));
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      other.focus();
      choose(other);
    });
  }
}

function legendItem(share: Share, colour: string): HTMLLIElement {
  const item = make("li");
  const swatch = make("span", "swatch");
  swatch.style.background = colour;
  swatch.setAttribute("aria-hidden", "true");
  item.append(swatch, `${share.language} `, make("span", "share", percent(share.fraction)));
  return item;
}

function stackItem(stacked: Stacked, most: number): HTMLLIElement {
  const item = make("li");
  const track = make("span", "track");
  const bar = make("span", "bar");
  bar.style.width = `${(100 * stacked.projects) / most}%`;
  track.setAttribute("aria-hidden", "true");
  track.append(bar);
  const count = make("span", "stack-count", String(stacked.projects));
  count.append(make("span", "sr", stacked.projects === 1 ? " project" : " projects"));
  item.append(make("span", "stack-tag", stacked.tag), track, count);
  return item;
}

function showStack(projects: readonly Project[]): void {
  const stack = stackOf(projects).slice(0, stackShown);
  const most = stack[0]?.projects ?? 1;
  const items = stack.map((stacked) => stackItem(stacked, most));
  const none = make("li", "none", "No project has a framework or technology tag yet.");
  byId("stack", HTMLUListElement).replaceChildren(...(items.length === 0 ? [none] : items));
}

function showSize(projects: readonly Project[]): void {
  const stats = klocStats(projects);
  const [largest, latest] = [largestOf(projects), latestOf(projects)];
  const cells: readonly [string, string][] = [
    ["projects-count", String(projects.length)],
    ["languages-count", String(tagOptions(projects).languages.length)],
    ["total", formatKloc(stats.total)],
    ["average", formatKloc(stats.average)],
    ["largest", largest ? `${largest.name}, ${formatKloc(linesOf(largest) / 1000)} KLOC` : "None"],
    ["latest", latest ? dayOf(latest) : "None"],
  ];
  for (const [id, text] of cells) byId(id, HTMLTableCellElement).textContent = text;
}

async function fromServer<T>(path: string, parse: (data: unknown) => T): Promise<T> {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`The server answered ${response.status}.`);
  return parse(await response.json());
}

type Loaded = {
  readonly commits: Promise<Calendar>;
  readonly forgejo: Promise<Calendar>;
  readonly code: Promise<readonly CodeDay[]>;
};

function loadGraphs(): Loaded {
  const loaded = {
    commits: fromServer("/api/commit-graph", parseCalendar),
    forgejo: fromServer("/api/forgejo-graph", parseCalendar),
    code: fromServer("/api/code-graph", (data) => parseCodeDays(data)),
  };
  for (const loading of Object.values(loaded)) loading.catch(() => undefined);
  return loaded;
}

type Draw = (size: Size) => SVGSVGElement;
type Graph = { readonly status: HTMLParagraphElement; readonly show: (draw: Draw | null) => void };

function graphIn(statusId: string, holderId: string): Graph {
  const holder = byId(holderId, HTMLDivElement);
  let current: Draw | null = null;
  let drawnAt = "";
  const measured = () => `${holder.clientWidth} ${holder.clientHeight}`;
  const redraw = () => {
    if (holder.clientWidth === 0 || measured() === drawnAt) return;
    const size = { width: holder.clientWidth, height: holder.clientHeight };
    holder.replaceChildren(...(current === null ? [] : [current(size)]));
    holder.scrollLeft = holder.scrollWidth;
    drawnAt = measured();
  };
  new ResizeObserver(redraw).observe(holder);
  const show = (draw: Draw | null) => {
    [current, drawnAt] = [draw, ""];
    redraw();
  };
  return { status: byId(statusId, HTMLParagraphElement), show };
}

async function showGraph<T>(graph: Graph, loading: Promise<T>, said: (found: T) => [string, Draw], failed: string) {
  try {
    const [text, draw] = said(await loading);
    graph.status.textContent = text;
    graph.show(draw);
  } catch {
    graph.status.textContent = failed;
    graph.show(null);
  }
}

function commitsSaid(statusId: string): (calendar: Calendar) => [string, Draw] {
  return (calendar) => [`${contributions(calendar.totalContributions)} in the last year`,
    (size) => commitGraph(calendar, statusId, size)];
}

function codeSaid(days: readonly CodeDay[]): [string, Draw] {
  const total = (kind: "added" | "removed") => days.reduce((sum, day) => sum + day[kind], 0);
  const [added, removed] = [total("added"), total("removed")];
  const text = `${lineCount(added)} lines added and ${lineCount(removed)} removed in the last ${days.length} days`;
  return [text, (size) => codeGraph(days, "code-status", size)];
}

function showGraphs(first: Loaded): void {
  const commits = graphIn("graph-status", "graph");
  const forgejo = graphIn("forgejo-status", "forgejo");
  const code = graphIn("code-status", "code");
  const show = (loaded: Loaded) => {
    const failed = (source: string) => `The commits could not be loaded from ${source}.`;
    void showGraph(commits, loaded.commits, commitsSaid("graph-status"), failed("GitHub"));
    void showGraph(forgejo, loaded.forgejo, commitsSaid("forgejo-status"), failed("Forgejo"));
    void showGraph(code, loaded.code, codeSaid, "The code graph could not be loaded from GitHub.");
  };
  show(first);
  setInterval(() => show(loadGraphs()), refreshMs);
}

function showOverview(catalogue: Catalogue, graphs: Loaded): void {
  const shares = languageShares(catalogue.projects);
  const colour = (language: string) => colourOf(catalogue.colours, language);
  byId("pie", HTMLDivElement).replaceChildren(pieChart(shares, colour));
  byId("legend", HTMLUListElement).replaceChildren(...shares.map((share) => legendItem(share, colour(share.language))));
  showSize(catalogue.projects);
  showStack(catalogue.projects);
  showGraphs(graphs);
}

async function start(): Promise<void> {
  const graphs = loadGraphs();
  const response = await fetch("/api/catalogue");
  if (!response.ok) throw new Error(`The server answered ${response.status}.`);
  const catalogue = parseCatalogue(await response.json());
  byId("github", HTMLAnchorElement).href = `https://github.com/${encodeURIComponent(catalogue.account)}`;
  let opened = false;
  setupBrowse(catalogue);
  setupPopup();
  setupTabs(() => {
    if (!opened) showOverview(catalogue, graphs);
    opened = true;
  });
}

start().catch((error: unknown) => {
  console.error(error);
  byId("count", HTMLParagraphElement).textContent = "The projects could not be loaded.";
});
