import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import type { IncomingMessage, ServerResponse } from "node:http";
import { extname, join, resolve, sep } from "node:path";

type Answer = {
  readonly status: number;
  readonly headers: Readonly<Record<string, string>>;
  readonly file?: string;
};

const types: Readonly<Record<string, string>> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
};

const pageHeaders = {
  "Content-Security-Policy": "default-src 'self'; connect-src 'self' https://api.github.com; base-uri 'none'; "
    + "form-action 'self'; frame-ancestors 'none'; object-src 'none'",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Cache-Control": "no-cache",
};

const readable = new Set(["GET", "HEAD"]);
const notFound: Answer = { status: 404, headers: {} };
const notAllowed: Answer = { status: 405, headers: { Allow: "GET, HEAD" } };

function inside(root: string, pathname: string): string {
  const base = resolve(root);
  const full = resolve(base, `.${pathname}`);
  if (full !== base && !full.startsWith(base + sep)) throw new Error(`${pathname} is outside the web folder.`);
  return full;
}

function fileAnswer(file: string): Answer {
  const type = types[extname(file)];
  return type === undefined ? notFound : { status: 200, headers: { "Content-Type": type }, file };
}

function folderAnswer(folder: string, pathname: string, search: string): Answer {
  if (pathname.endsWith("/")) return fileAnswer(join(folder, "index.html"));
  return { status: 301, headers: { Location: `/${pathname.replace(/^\/+/, "")}/${search}` } };
}

async function answerFor(root: string, url: string): Promise<Answer> {
  const { pathname, search } = new URL(url, "http://localhost");
  const path = inside(root, decodeURIComponent(pathname));
  const found = await stat(path).catch(() => null);
  if (found === null) return notFound;
  return found.isDirectory() ? folderAnswer(path, pathname, search) : fileAnswer(path);
}

export async function serveFile(root: string, req: IncomingMessage, res: ServerResponse): Promise<void> {
  const allowed = readable.has(String(req.method));
  const answer = allowed ? await answerFor(root, String(req.url)).catch(() => notFound) : notAllowed;
  res.writeHead(answer.status, { ...pageHeaders, ...answer.headers });
  if (answer.file === undefined || req.method === "HEAD") return void res.end();
  createReadStream(answer.file).on("error", () => res.destroy()).pipe(res);
}
