import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { createLimiter, parseContact, type Limiter, type Mail } from "./contact.ts";
import { serveFile } from "./files.ts";

export type Send = (mail: Mail) => Promise<boolean>;

export type AppOptions = {
  readonly webRoot: string;
  readonly send: Send | null;
};

type Reply = {
  readonly status: number;
  readonly body: { readonly error?: string };
};

const contactPath = "/api/contact";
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

export function createApp(options: AppOptions): Server {
  const limited = createLimiter(10 * 60 * 1000, 5);
  return createServer((req, res) => {
    if (new URL(String(req.url), "http://localhost").pathname !== contactPath) {
      void serveFile(options.webRoot, req, res);
    } else if (req.method !== "POST") {
      reply(res, failure(405, "Messages are sent with POST."));
    } else {
      readBody(req)
        .then((body) => answer(body, clientAddress(req), options.send, limited))
        .then((answered) => reply(res, answered), () => reply(res, failure(400, "The message could not be read.")));
    }
  });
}
