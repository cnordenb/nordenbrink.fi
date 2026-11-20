const minCell = 24;
const maxColumns = 80;
const sharpness = 0.75;
const maxPitch = 27;
const glowPitch = 7;
const glowShares = [0.4, 1, 1, 1, 1];
const fallSpeed = 0.24;
const rowStep = 0.01;
const raindropLength = 0.75;
const contrast = 1.1;
const dim = 0.5;
const cycleSpeed = 1.8;
const frameMs = 15;
const maxLoad = 0.25;
const costFrames = 8;
const reach = 3;
const glyphCount = 57;
const levels = 24;
const cutGain = 7;
const cutPower = 16;

type Pen = CanvasRenderingContext2D;
type Stop<Value> = readonly [at: number, value: Value];
type Look = {
  readonly weight: "lighter" | "destination-in" | "source-atop";
  readonly colours: readonly Stop<string>[];
  readonly strengths: readonly Stop<number>[];
  readonly tip: readonly [strength: number, colour: string];
};
type Tools = { readonly look: Look; readonly out: Pen; readonly shapes: Pen; readonly strip: Pen; readonly small: Pen };
type Coat = Tools & {
  readonly pitch: number;
  readonly hues: Uint32Array;
  readonly cells: ImageData;
  readonly pixels: Uint32Array;
};
type Sign = { glyph: number; age: number; drawn: number; readonly share: number };
type Column = { readonly offset: number; readonly speed: number; readonly signs: Sign[] };
type Stage = {
  readonly pen: Pen;
  readonly mask: Pen;
  readonly glow: Tools;
  readonly signs: readonly Tools[];
  readonly wide: readonly Pen[];
  readonly grid: Column[];
};
type Scene = {
  readonly glow: Coat;
  readonly signs: readonly Coat[];
  readonly ratio: number;
  readonly zoom: number;
  readonly boxes: readonly DOMRect[];
};

const glowLook: Look = {
  weight: "source-atop",
  colours: [[1, "--rain-glow"]],
  strengths: [[0.167, 0], [0.167, 0.112], [1, 0.93]],
  tip: [0.95, "--rain-tip-glow"],
};
const signLooks: readonly Look[] = [
  {
    weight: "destination-in",
    colours: [[0.3, "--rain-dim"], [0.76, "--rain"], [0.93, "--rain-bright"]],
    strengths: [[0.016, 0], [0.135, 0.2], [0.235, 0.5], [0.285, 1]],
    tip: [1, "--rain-tip"],
  },
  {
    weight: "lighter",
    colours: [[0.56, "--rain-dim"], [1, "--rain-rim"]],
    strengths: [[0.016, 0], [0.135, 0.1], [0.325, 0.39], [0.65, 0.75], [1, 0.95]],
    tip: [1, "--rain-tip-glow"],
  },
];

function need(pen: Pen | null): Pen {
  if (pen === null) throw new Error("This browser cannot draw on a canvas.");
  return pen;
}

function blank(): Pen {
  return need(document.createElement("canvas").getContext("2d"));
}

function resize(pen: Pen, width: number, height: number): void {
  pen.canvas.width = Math.ceil(width);
  pen.canvas.height = Math.ceil(height);
}

function pick(): number {
  return Math.floor(Math.random() * glyphCount);
}

function cycle(sign: Sign, passed: number): void {
  sign.age += passed * cycleSpeed;
  if (sign.age < 1) return;
  sign.glyph = pick();
  sign.age %= 1;
}

function wobble(x: number): number {
  return x + 0.3 * Math.sin(Math.SQRT2 * x) + 0.2 * Math.sin(Math.sqrt(5) * x);
}

function light(column: Column, row: number, seconds: number): number {
  const time = wobble((column.offset + seconds * fallSpeed * column.speed - row * rowStep) / raindropLength);
  return 1 - (time - Math.floor(time));
}

function hue(here: number, below: number, share: number): number {
  if (share === 1 && here > below) return levels + 1;
  return Math.max(0, Math.ceil((here * contrast - dim) / (contrast - dim) * share * levels));
}

function gap(box: DOMRect, x: number, y: number, cell: number): number {
  return Math.hypot(Math.max(box.left - x - cell, x - box.right, 0), Math.max(box.top - y - cell, y - box.bottom, 0));
}

function share(boxes: readonly DOMRect[], x: number, y: number, cell: number): number {
  return Math.min(1, ...boxes.map((box) => gap(box, x, y, cell) / (reach * cell)));
}

function sow(grid: Column[], columns: number, rows: number, cell: number, boxes: readonly DOMRect[]): void {
  grid.length = Math.min(grid.length, columns);
  for (let c = 0; c < columns; c++) {
    const column = (grid[c] ??= { offset: Math.random() * 1000, speed: 0.5 + Math.random() * 0.5, signs: [] });
    column.signs.length = Math.min(column.signs.length, rows);
    for (let r = 0; r < rows; r++) {
      const { glyph = pick(), age = Math.random() }: Partial<Sign> = column.signs[r] ?? {};
      column.signs[r] = { glyph, age, drawn: -1, share: share(boxes, c * cell, r * cell, cell) };
    }
  }
}

function rgb(style: CSSStyleDeclaration, name: string): readonly number[] {
  const pairs = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(style.getPropertyValue(name).trim());
  if (pairs === null) throw new Error(`${name} must be a colour written as #rrggbb.`);
  return pairs.slice(1).map((pair) => parseInt(pair, 16));
}

function mix(stops: readonly Stop<readonly number[]>[], at: number): readonly number[] {
  const before = stops.findLast(([stop]) => stop <= at);
  const after = stops.find(([stop]) => stop > at);
  if (before === undefined || after === undefined) return (before ?? after)?.[1] ?? [];
  const weight = (at - before[0]) / (after[0] - before[0]);
  return before[1].map((value, part) => value + ((after[1][part] ?? value) - value) * weight);
}

function hues(look: Look, style: CSSStyleDeclaration): Uint32Array {
  const bytes = new Uint8ClampedArray((levels + 2) * 4);
  const colours = look.colours.map(([at, name]): Stop<readonly number[]> => [at, rgb(style, name)]);
  const strengths = look.strengths.map(([at, value]): Stop<readonly number[]> => [at, [value * 255]]);
  for (let level = 1; level <= levels; level++) {
    const at = (level - 0.5) / levels;
    bytes.set([...mix(colours, at), ...mix(strengths, at)], level * 4);
  }
  bytes.set([...rgb(style, look.tip[1]), look.tip[0] * 255], (levels + 1) * 4);
  return new Uint32Array(bytes.buffer);
}

function stamp(coats: readonly Coat[], sign: Sign, c: number, r: number): void {
  if (sign.drawn === sign.glyph) return;
  for (const { shapes, strip, pitch } of coats) {
    shapes.clearRect(c * pitch, r * pitch, pitch, pitch);
    shapes.drawImage(strip.canvas, 0, sign.glyph * pitch, pitch, pitch, c * pitch, r * pitch, pitch, pitch);
  }
  sign.drawn = sign.glyph;
}

function dress(tools: Tools, pitch: number, grid: readonly Column[], sheet: HTMLImageElement,
  style: CSSStyleDeclaration): Coat {
  const { look, out, shapes, strip, small } = tools;
  const cells = new ImageData(grid.length, grid[0]?.signs.length ?? 1);
  resize(small, cells.width, cells.height);
  resize(out, cells.width * pitch, cells.height * pitch);
  resize(shapes, cells.width * pitch, cells.height * pitch);
  resize(strip, pitch, glyphCount * pitch);
  out.imageSmoothingEnabled = false;
  strip.drawImage(sheet, 0, 0, pitch, glyphCount * pitch);
  strip.globalCompositeOperation = look.weight;
  strip.drawImage(strip.canvas, 0, 0);
  return { ...tools, pitch, hues: hues(look, style), cells, pixels: new Uint32Array(cells.data.buffer) };
}

function fit(stage: Stage, sheet: HTMLImageElement, dry: readonly Element[]): Scene {
  const { pen, mask, wide, grid } = stage;
  const { clientWidth: width, clientHeight: height } = pen.canvas;
  const cell = Math.max(minCell, Math.max(width, height) / maxColumns);
  const pitch = Math.min(maxPitch, Math.round(cell * devicePixelRatio * sharpness));
  const style = getComputedStyle(pen.canvas);
  const boxes = dry.map((part) => part.getBoundingClientRect());
  resize(pen, width * pitch / cell, height * pitch / cell);
  pen.globalCompositeOperation = "destination-over";
  sow(grid, Math.ceil(width / cell) || 1, Math.ceil(height / cell) || 1, cell, boxes);
  const glow = dress(stage.glow, glowPitch, grid, sheet, style);
  const signs = stage.signs.map((tools) => dress(tools, pitch, grid, sheet, style));
  resize(mask, glow.out.canvas.width, glow.out.canvas.height);
  mask.globalCompositeOperation = "lighter";
  wide.forEach((layer, k) => resize(layer, mask.canvas.width / 2 ** (k + 1), mask.canvas.height / 2 ** (k + 1)));
  return { glow, signs, ratio: pitch / cell, zoom: pitch / glowPitch, boxes };
}

function render({ out, small, cells, shapes, pitch }: Coat): void {
  small.putImageData(cells, 0, 0);
  out.globalCompositeOperation = "source-over";
  out.clearRect(0, 0, out.canvas.width, out.canvas.height);
  out.drawImage(small.canvas, 0, 0, cells.width * pitch, cells.height * pitch);
  out.globalCompositeOperation = "destination-in";
  out.drawImage(shapes.canvas, 0, 0);
}

function cutFaint(layer: Pen, mask: Pen): void {
  mask.clearRect(0, 0, mask.canvas.width, mask.canvas.height);
  for (let turn = 0; turn < cutGain; turn++) mask.drawImage(layer.canvas, 0, 0);
  layer.globalCompositeOperation = "destination-in";
  for (let turn = 0; turn < cutPower; turn++) layer.drawImage(mask.canvas, 0, 0);
  layer.globalCompositeOperation = "source-over";
}

function halo({ pen, mask, wide }: Stage, source: Pen, zoom: number): void {
  [source, ...wide].forEach((layer, k, layers) => {
    const { canvas } = layer;
    const sharper = layers[k - 1]?.canvas;
    if (sharper !== undefined) {
      layer.clearRect(0, 0, canvas.width, canvas.height);
      layer.drawImage(sharper, 0, 0, sharper.width / 2, sharper.height / 2);
    }
    cutFaint(layer, mask);
    pen.globalAlpha = glowShares[k] ?? 1;
    pen.drawImage(canvas, 0, 0, canvas.width * zoom * 2 ** k, canvas.height * zoom * 2 ** k);
  });
  pen.globalAlpha = 1;
}

function paint(stage: Stage, { glow, signs, ratio, zoom, boxes }: Scene, seconds: number, passed: number): void {
  const { pen, grid } = stage;
  const coats = [glow, ...signs];
  grid.forEach((column, c) => column.signs.reduceRight((below, sign, r) => {
    const here = light(column, r, seconds);
    const at = hue(here, below, sign.share);
    cycle(sign, passed);
    if (at > 0) stamp(coats, sign, c, r);
    for (const coat of coats) coat.pixels[r * grid.length + c] = coat.hues[at] ?? 0;
    return here;
  }, light(column, column.signs.length, seconds)));
  coats.forEach(render);
  pen.clearRect(0, 0, pen.canvas.width, pen.canvas.height);
  for (const coat of signs) pen.drawImage(coat.out.canvas, 0, 0);
  halo(stage, glow.out, zoom);
  for (const box of boxes) pen.clearRect(box.left * ratio, box.top * ratio, box.width * ratio, box.height * ratio);
}

export function rain(canvas: HTMLCanvasElement, dry: readonly Element[]): void {
  const sheet = new Image();
  const tools = (look: Look): Tools => ({ look, out: blank(), shapes: blank(), strip: blank(), small: blank() });
  const stage: Stage = {
    pen: need(canvas.getContext("2d")),
    mask: blank(),
    glow: tools(glowLook),
    signs: signLooks.map(tools),
    wide: glowShares.slice(1).map(blank),
    grid: [],
  };
  sheet.addEventListener("load", () => {
    let scene = fit(stage, sheet, dry);
    let last = 0;
    let cost = 0;
    const refit = (): void => {
      scene = fit(stage, sheet, dry);
    };
    const frame = (now: number): void => {
      requestAnimationFrame(frame);
      if (now - last < Math.max(frameMs, cost / maxLoad)) return;
      const start = performance.now();
      paint(stage, scene, now / 1000, (now - last) / 1000);
      cost += (performance.now() - start - cost) / costFrames;
      last = now;
    };
    addEventListener("resize", refit);
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", refit);
    requestAnimationFrame(frame);
  });
  sheet.src = new URL("../glyphs.svg", import.meta.url).href;
}
