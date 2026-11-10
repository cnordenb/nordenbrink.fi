import { commitCount, type Share, type Week } from "./overview.ts";

const svgNs = "http://www.w3.org/2000/svg";

export const colours = 8;

export function percent(fraction: number): string {
  return `${Math.round(fraction * 100)}%`;
}

export function shareName(share: Share): string {
  return `${share.language} ${percent(share.fraction)}`;
}

function chart(viewBox: string, label: string): SVGSVGElement {
  const drawn = document.createElementNS(svgNs, "svg");
  drawn.setAttribute("viewBox", viewBox);
  drawn.setAttribute("role", "img");
  drawn.setAttribute("aria-label", label);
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

function slice(share: Share, start: number, index: number): SVGElement {
  const colour = `c${index % colours}`;
  if (share.fraction >= 1) return shape("circle", { class: colour, r: "1" }, shareName(share));
  const arc = `A1 1 0 ${share.fraction > 0.5 ? 1 : 0} 1 ${point(start + share.fraction)}`;
  return shape("path", { class: colour, d: `M0 0L${point(start)}${arc}Z` }, shareName(share));
}

export function pieChart(shares: readonly Share[]): SVGSVGElement {
  const drawn = chart("-1 -1 2 2", `Languages: ${shares.map(shareName).join(", ")}`);
  let start = 0;
  shares.forEach((share, index) => {
    drawn.append(slice(share, start, index));
    start += share.fraction;
  });
  return drawn;
}

export function barChart(weeks: readonly Week[], label: string): SVGSVGElement {
  const most = Math.max(1, ...weeks.map((week) => week.commits));
  const drawn = chart(`0 0 ${weeks.length * 10} 100`, label);
  drawn.setAttribute("preserveAspectRatio", "none");
  weeks.forEach((week, index) => {
    const height = (week.commits / most) * 96;
    const bar = { x: String(index * 10 + 1), y: String(100 - height), width: "8", height: String(height) };
    drawn.append(shape("rect", bar, `Week from ${week.start}: ${commitCount(week.commits)}`));
  });
  return drawn;
}
