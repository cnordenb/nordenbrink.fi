import { contributions, levels, months, weekday, type Calendar, type Day } from "./calendar.ts";
import type { CodeDay, Share } from "./overview.ts";

export type Size = { readonly width: number; readonly height: number };

const svgNs = "http://www.w3.org/2000/svg";
const left = 36;
const top = 20;
const leastPitch = 10;
const mostPitch = 30;
const head = 8;
const gutter = 64;
const foot = 22;
const dateEvery = 5;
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

function sizedChart(size: Size, labelledBy: string): SVGSVGElement {
  const drawn = chart(`0 0 ${size.width} ${size.height}`);
  drawn.setAttribute("width", String(size.width));
  drawn.setAttribute("height", String(size.height));
  drawn.setAttribute("aria-labelledby", labelledBy);
  return drawn;
}

function shape(name: "path" | "circle" | "rect" | "line", attributes: Record<string, string>, title = ""): SVGElement {
  const drawn = document.createElementNS(svgNs, name);
  for (const [key, value] of Object.entries(attributes)) drawn.setAttribute(key, value);
  if (title === "") return drawn;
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

function label(text: string, x: number, y: number, anchor = "start"): SVGTextElement {
  const drawn = document.createElementNS(svgNs, "text");
  drawn.setAttribute("x", String(x));
  drawn.setAttribute("y", String(y));
  drawn.setAttribute("text-anchor", anchor);
  drawn.textContent = text;
  return drawn;
}

function dayCell(day: Day, week: number, pitch: number): SVGElement {
  const place = { x: String(left + week * pitch), y: String(top + weekday(day) * pitch) };
  const size = { width: String(pitch * 0.8), height: String(pitch * 0.8), rx: "2" };
  const level = `g${levels.indexOf(day.contributionLevel)}`;
  return shape("rect", { ...place, ...size, class: level }, `${contributions(day.contributionCount)} on ${day.date}`);
}

export function commitGraph(calendar: Calendar, labelledBy: string, room: Size): SVGSVGElement {
  const tall = room.height > top ? (room.height - top) / 7 : mostPitch;
  const pitch = Math.min(mostPitch, tall, Math.max(leastPitch, (room.width - left) / calendar.weeks.length));
  const drawn = sizedChart({ width: left + calendar.weeks.length * pitch, height: top + 7 * pitch }, labelledBy);
  drawn.append(
    ...months(calendar.weeks).map((month) => label(month.name, left + month.week * pitch, top - 6)),
    ...dayNames.map(([row, name]) => label(name, 0, top + (row + 0.4) * pitch + 4)),
    ...calendar.weeks.flatMap((week, index) => week.contributionDays.map((day) => dayCell(day, index, pitch))),
  );
  return drawn;
}

export function lineCount(lines: number): string {
  return lines.toLocaleString("en");
}

function bars(day: CodeDay, x: number, width: number, zero: number, scale: number): SVGElement[] {
  const bar = (y: number, lines: number, kind: "added" | "removed") => shape("rect",
    { x: String(x), y: String(y), width: String(width), height: String(lines * scale), rx: "2", class: kind },
    `${lineCount(lines)} lines ${kind} on ${day.date}`);
  return [...(day.added > 0 ? [bar(zero - day.added * scale, day.added, "added")] : []),
    ...(day.removed > 0 ? [bar(zero, day.removed, "removed")] : [])];
}

function dateName(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en", { month: "short", day: "numeric", timeZone: "UTC" });
}

function dateLabels(days: readonly CodeDay[], pitch: number, size: Size): SVGTextElement[] {
  const centre = (index: number) => Math.min(size.width - 24, Math.max(gutter + 24, gutter + (index + 0.5) * pitch));
  return days.flatMap((day, index) => ((days.length - 1 - index) % dateEvery === 0
    ? [label(dateName(day.date), centre(index), size.height - 4, "middle")] : []));
}

export function codeGraph(days: readonly CodeDay[], labelledBy: string, size: Size): SVGSVGElement {
  const drawn = sizedChart(size, labelledBy);
  const most = (kind: "added" | "removed") => Math.max(1, ...days.map((day) => day[kind]));
  const [added, removed] = [most("added"), most("removed")];
  const pitch = (size.width - gutter) / days.length;
  const scale = (size.height - foot - head) / (added + removed);
  const zero = head + added * scale;
  drawn.append(
    shape("line", { x1: String(gutter), x2: String(size.width), y1: String(zero), y2: String(zero), class: "zero" }),
    label(`+${lineCount(added)}`, gutter - 8, head + 5, "end"),
    label("0", gutter - 8, zero + 5, "end"),
    label(`-${lineCount(removed)}`, gutter - 8, size.height - foot + 5, "end"),
    ...days.flatMap((day, index) => bars(day, gutter + (index + 0.1) * pitch, pitch * 0.8, zero, scale)),
    ...dateLabels(days, pitch, size),
  );
  return drawn;
}
