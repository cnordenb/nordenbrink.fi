export type Mail = {
  readonly name: string;
  readonly email: string | null;
  readonly text: string;
};

export type Send = (mail: Mail) => Promise<boolean>;

export type MailConfig = {
  readonly apiKey: string;
  readonly to: string;
  readonly from: string;
};

export type Contact =
  | { readonly kind: "mail"; readonly mail: Mail }
  | { readonly kind: "trap" }
  | { readonly kind: "invalid"; readonly error: string };

export type Limiter = (key: string) => boolean;

type Fields = Readonly<Record<string, unknown>>;

const limits = { name: 100, email: 200, text: 5000 };

function invalid(error: string): Contact {
  return { kind: "invalid", error };
}

function field(data: Fields, name: string): string {
  const value = data[name];
  return typeof value === "string" ? value.trim() : "";
}

function readJson(body: string): Fields | null {
  try {
    const data: unknown = JSON.parse(body);
    return typeof data === "object" ? { ...data } : {};
  } catch {
    return null;
  }
}

function incomplete(mail: Mail): boolean {
  return [mail.name, mail.text].includes("");
}

function badName(mail: Mail): boolean {
  return /[\r\n<>]/.test(mail.name);
}

function badEmail(mail: Mail): boolean {
  return mail.email !== null && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(mail.email);
}

function tooLong(mail: Mail): boolean {
  return [mail.name.length - limits.name, (mail.email ?? "").length - limits.email, mail.text.length - limits.text]
    .some((over) => over > 0);
}

const problems: readonly (readonly [(mail: Mail) => boolean, string])[] = [
  [incomplete, "Please write your name and a message."],
  [badName, "Please write your name without line breaks or angle brackets."],
  [badEmail, "Please give a valid email address."],
  [tooLong, "The message is too long."],
];

function check(mail: Mail): string | null {
  return problems.find(([found]) => found(mail))?.[1] ?? null;
}

export function parseContact(body: string): Contact {
  const data = readJson(body);
  if (data === null) return invalid("The message could not be read.");
  if (field(data, "website")) return { kind: "trap" };
  const mail = { name: field(data, "name"), email: field(data, "email") || null, text: field(data, "message") };
  const error = check(mail);
  return error === null ? { kind: "mail", mail } : invalid(error);
}

export function createLimiter(timeZone: string, max: number): Limiter {
  const dayOf = new Intl.DateTimeFormat("en-CA", { timeZone });
  const hits = new Map<string, { readonly day: string; readonly count: number }>();
  return (key) => {
    const day = dayOf.format(Date.now());
    const before = hits.get(key);
    const count = before?.day === day ? before.count + 1 : 1;
    hits.set(key, { day, count });
    return count > max;
  };
}

function sender(mail: Mail): string {
  return mail.email === null ? mail.name : `${mail.name} <${mail.email}>`;
}

export function resendMailer(config: MailConfig): Send {
  return async (mail) => {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: config.from,
          to: config.to,
          ...(mail.email === null ? {} : { reply_to: sender(mail) }),
          subject: `Contact form: ${mail.name}`,
          text: `From: ${sender(mail)}\n\n${mail.text}`,
        }),
      });
      if (!response.ok) console.error("Resend refused the message:", response.status, await response.text());
      return response.ok;
    } catch (error) {
      console.error("The message could not be sent:", error);
      return false;
    }
  };
}
