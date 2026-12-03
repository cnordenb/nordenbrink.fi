import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { createLimiter, parseContact, type Limiter, type Send } from "./contact.ts";
import { serveFile } from "./files.ts";
import { refreshed, type Load } from "./github.ts";
import type { Calendar } from "../src/portfolio/calendar.ts";
import type { CodeDay } from "../src/portfolio/overview.ts";
import type { Catalogue } from "../src/portfolio/catalogue.ts";

export type AppOptions = {
  readonly webRoot: string;
  readonly send: Send | null;
  readonly commitGraph: Load<Calendar>;
  readonly forgejoGraph: Load<Calendar>;
  readonly codeGraph: Load<{ readonly days: readonly CodeDay[] }>;
  readonly catalogue: Load<Catalogue>;
};

type Reply = {
  readonly status: number;
  readonly type: string;
  readonly body: string;
};

type Route = (req: IncomingMessage) => Promise<Reply>;

const contactPath = "/api/contact";
const graphPath = "/api/commit-graph";
const forgejoGraphPath = "/api/forgejo-graph";
const codeGraphPath = "/api/code-graph";
const cataloguePath = "/api/catalogue";
const maxBody = 32 * 1024;
const hourMs = 60 * 60 * 1000;
const dayMs = 24 * hourMs;
const success = json({});

function json(body: object, status = 200): Reply {
  return { status, type: "application/json; charset=utf-8", body: JSON.stringify(body) };
}

function failure(status: number, error: string): Reply {
  return json({ error }, status);
}

function reply(res: ServerResponse, answer: Reply): void {
  res.writeHead(answer.status, {
    "Content-Type": answer.type,
    "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": "no-store",
    Connection: "close",
  });
  res.end(answer.body);
}

function readBody(req: IncomingMessage): Promise<string | null> {
  return new Promise((done, broken) => {
    let body = "";
    req.setEncoding("utf8");
    req.on("data", (chunk: string) => {
      body = body.length > maxBody ? body : body + chunk;
    });
    req.on("end", () => done(body.length > maxBody ? null : body));
    req.on("error", broken);
  });
}

function clientAddress(req: IncomingMessage): string {
  const forwarded = String(req.headers["x-forwarded-for"] ?? "").split(",").at(-1)?.trim();
  return forwarded || req.socket.remoteAddress || "unknown";
}

async function answer(body: string | null, from: string, send: Send | null, limited: Limiter): Promise<Reply> {
  if (body === null) return failure(413, "The message is too large.");
  const contact = parseContact(body);
  if (contact.kind === "trap") return success;
  if (limited(from)) return failure(429, "Too many messages. Please try again later.");
  if (contact.kind === "invalid") return failure(400, contact.error);
  if (send === null) return failure(503, "The contact form is not set up yet.");
  return (await send(contact.mail)) ? success : failure(502, "The message could not be sent. Please try again later.");
}

async function contactAnswer(req: IncomingMessage, send: Send | null, limited: Limiter): Promise<Reply> {
  if (req.method !== "POST") return failure(405, "Messages are sent with POST.");
  return readBody(req)
    .then((body) => answer(body, clientAddress(req), send, limited))
    .catch(() => failure(400, "The message could not be read."));
}

function fromSource<T>(what: string, source: string, load: Load<T>, show: (found: T) => Reply): Route {
  void load();
  return async () => {
    const found = await load();
    return found === null ? failure(502, `The ${what} could not be fetched from ${source}.`) : show(found);
  };
}

export function createApp(options: AppOptions): Server {
  const limited = createLimiter("Europe/Helsinki", 3);
  const routes = new Map<string, Route>([
    [contactPath, (req) => contactAnswer(req, options.send, limited)],
    [graphPath, fromSource("commit graph", "GitHub", refreshed(options.commitGraph, dayMs), json)],
    [forgejoGraphPath, fromSource("commit graph", "Forgejo", refreshed(options.forgejoGraph, hourMs), json)],
    [codeGraphPath, fromSource("code graph", "GitHub", refreshed(options.codeGraph, hourMs), json)],
    [cataloguePath, fromSource("projects", "GitHub", options.catalogue, json)],
  ]);
  return createServer((req, res) => {
    const route = routes.get(new URL(String(req.url), "http://localhost").pathname);
    if (route === undefined) void serveFile(options.webRoot, req, res);
    else void route(req).then((answered) => reply(res, answered));
  });
}
