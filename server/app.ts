import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { createLimiter, parseContact, type Limiter, type Send } from "./contact.ts";
import { serveFile } from "./files.ts";
import { hourly, type Load } from "./github.ts";

export type AppOptions = {
  readonly webRoot: string;
  readonly send: Send | null;
  readonly commitGraph: Load;
};

type Reply = {
  readonly status: number;
  readonly body: object;
};

type Route = (req: IncomingMessage) => Promise<Reply>;

const contactPath = "/api/contact";
const graphPath = "/api/commit-graph";
const maxBody = 32 * 1024;
const success: Reply = { status: 200, body: {} };

function failure(status: number, error: string): Reply {
  return { status, body: { error } };
}

function reply(res: ServerResponse, answer: Reply): void {
  res.writeHead(answer.status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    Connection: "close",
  });
  res.end(JSON.stringify(answer.body));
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

async function graphAnswer(graph: Load): Promise<Reply> {
  const calendar = await graph();
  if (calendar === null) return failure(502, "The commit graph could not be fetched from GitHub.");
  return { status: 200, body: calendar };
}

export function createApp(options: AppOptions): Server {
  const limited = createLimiter(10 * 60 * 1000, 5);
  const graph = hourly(options.commitGraph);
  const routes = new Map<string, Route>([
    [contactPath, (req) => contactAnswer(req, options.send, limited)],
    [graphPath, () => graphAnswer(graph)],
  ]);
  return createServer((req, res) => {
    const route = routes.get(new URL(String(req.url), "http://localhost").pathname);
    if (route === undefined) void serveFile(options.webRoot, req, res);
    else void route(req).then((answered) => reply(res, answered));
  });
}
