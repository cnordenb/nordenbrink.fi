import { linesOf, parseCatalogue, tagKinds, tagsOf, type Catalogue, type Project, type TagKind } from "./catalogue.ts";
import { browse, isSortKey, noFilters, tagOptions, type Filters, type View } from "./browse.ts";
import { commitSummary, formatKloc, klocStats, languageShares, weeklyCommits, type Share } from "./overview.ts";
import { barChart, colours, pieChart, shareName } from "./charts.ts";

const weeks = 12;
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

function projectItem(project: Project): HTMLLIElement {
  const item = make("li", "project");
  const heading = make("h2");
  const link = make("a", "", project.name);
  link.href = project.url;
  heading.append(link);
  item.append(heading);
  const tags = tagKinds.flatMap((kind) => tagsOf(project, kind)).join(" · ");
  if (project.description) item.append(make("p", "description", project.description));
  if (tags) item.append(make("p", "tags", tags));
  item.append(make("p", "meta", `${formatKloc(linesOf(project) / 1000)} KLOC · updated ${project.updated}`));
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

function legendItem(share: Share, index: number): HTMLLIElement {
  const item = make("li");
  const swatch = make("span", `swatch c${index % colours}`);
  swatch.setAttribute("aria-hidden", "true");
  item.append(swatch, shareName(share));
  return item;
}

async function events(account: string, page: number): Promise<unknown[]> {
  const url = `https://api.github.com/users/${encodeURIComponent(account)}/events/public?per_page=100&page=${page}`;
  const response = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
  if (!response.ok) throw new Error(`GitHub answered ${response.status}.`);
  const data: unknown = await response.json();
  return Array.isArray(data) ? data : [];
}

async function showCommits(account: string): Promise<void> {
  const status = byId("graph-status", HTMLParagraphElement);
  try {
    const pages = await Promise.all([1, 2, 3].map((page) => events(account, page)));
    const counted = weeklyCommits(pages.flat(), new Date().toISOString().slice(0, 10), weeks);
    byId("graph", HTMLDivElement).replaceChildren(barChart(counted, commitSummary(counted)));
    status.textContent = `${commitSummary(counted)}, live from GitHub.`;
  } catch {
    status.textContent = "The commits could not be loaded from GitHub.";
  }
}

function showOverview(catalogue: Catalogue): void {
  const shares = languageShares(catalogue.projects);
  const stats = klocStats(catalogue.projects);
  byId("pie", HTMLDivElement).replaceChildren(pieChart(shares));
  byId("legend", HTMLUListElement).replaceChildren(...shares.map(legendItem));
  byId("total", HTMLTableCellElement).textContent = formatKloc(stats.total);
  byId("average", HTMLTableCellElement).textContent = formatKloc(stats.average);
  void showCommits(catalogue.account);
  setInterval(() => void showCommits(catalogue.account), refreshMs);
}

async function start(): Promise<void> {
  const response = await fetch("projects.json");
  const catalogue = parseCatalogue(await response.json());
  let opened = false;
  setupBrowse(catalogue);
  setupPopup();
  setupTabs(() => {
    if (!opened) showOverview(catalogue);
    opened = true;
  });
}

start().catch((error: unknown) => {
  console.error(error);
  byId("count", HTMLParagraphElement).textContent = "The projects could not be loaded.";
});
