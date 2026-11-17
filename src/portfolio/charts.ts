import { contributions, levels, months, weekday, type Calendar, type Day } from "./calendar.ts";
import type { Share } from "./overview.ts";

const svgNs = "http://www.w3.org/2000/svg";
const cell = 10;
const pitch = 13;
const left = 30;
const top = 18;
const dayNames: readonly (readonly [number, string])[] = [[1, "Mon"], [3, "Wed"], [5, "Fri"]];

export function percent(fraction: number): string {
  return `${Math.round(fraction * 100)}%`;
}

export function shareName(share: Share): string {
  return `${share.language} ${percent(share.fraction)}`;
}

function chart(viewBox: string): SVGSVGElement {
  const drawn = document.createElementNS(svgNs, "svg");
  drawn.setAttribute("viewBox", viewBox);
  drawn.setAttribute("role", "img");
  return drawn;
}

function shape(name: "path" | "circle" | "rect", attributes: Record<string, string>, title: string): SVGElement {
  const drawn = document.createElementNS(svgNs, name);
  for (const [key, value] of Object.entries(attributes)) drawn.setAttribute(key, value);
  const tip = document.createElementNS(svgNs, "title");
  tip.textContent = title;
  drawn.append(tip);
  return drawn;
}

function point(turn: number): string {
  const angle = 2 * Math.PI * turn - Math.PI / 2;
  return `${Math.cos(angle).toFixed(4)} ${Math.sin(angle).toFixed(4)}`;
}

function slice(share: Share, start: number, colour: string): SVGElement {
  const arc = `A1 1 0 ${share.fraction > 0.5 ? 1 : 0} 1 ${point(start + share.fraction)}`;
  const drawn = share.fraction >= 1 ? shape("circle", { r: "1" }, shareName(share))
    : shape("path", { d: `M0 0L${point(start)}${arc}Z` }, shareName(share));
  drawn.style.fill = colour;
  return drawn;
}

export function pieChart(shares: readonly Share[], colour: (language: string) => string): SVGSVGElement {
  const drawn = chart("-1 -1 2 2");
  drawn.setAttribute("aria-label", `Languages: ${shares.map(shareName).join(", ")}`);
  let start = 0;
  for (const share of shares) {
    drawn.append(slice(share, start, colour(share.language)));
    start += share.fraction;
  }
  return drawn;
}

function label(text: string, x: number, y: number): SVGTextElement {
  const drawn = document.createElementNS(svgNs, "text");
  drawn.setAttribute("x", String(x));
  drawn.setAttribute("y", String(y));
  drawn.textContent = text;
  return drawn;
}

function dayCell(day: Day, week: number): SVGElement {
  const place = { x: String(left + week * pitch), y: String(top + weekday(day) * pitch) };
  const size = { width: String(cell), height: String(cell), rx: "2" };
  const level = `g${levels.indexOf(day.contributionLevel)}`;
  return shape("rect", { ...place, ...size, class: level }, `${contributions(day.contributionCount)} on ${day.date}`);
}

export function commitGraph(calendar: Calendar, labelledBy: string): SVGSVGElement {
  const drawn = chart(`0 0 ${left + calendar.weeks.length * pitch} ${top + 7 * pitch}`);
  drawn.setAttribute("aria-labelledby", labelledBy);
  drawn.append(
    ...months(calendar.weeks).map((month) => label(month.name, left + month.week * pitch, top - 6)),
    ...dayNames.map(([row, name]) => label(name, 0, top + row * pitch + cell - 1)),
    ...calendar.weeks.flatMap((week, index) => week.contributionDays.map((day) => dayCell(day, index))),
  );
  return drawn;
}
