export type Mail = {
  readonly name: string;
  readonly email: string;
  readonly text: string;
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
  return [mail.name, mail.email, mail.text].includes("");
}

function badName(mail: Mail): boolean {
  return /[\r\n<>]/.test(mail.name);
}

function badEmail(mail: Mail): boolean {
  return !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(mail.email);
}

function tooLong(mail: Mail): boolean {
  return [mail.name.length - limits.name, mail.email.length - limits.email, mail.text.length - limits.text]
    .some((over) => over > 0);
}

const problems: readonly (readonly [(mail: Mail) => boolean, string])[] = [
  [incomplete, "Please fill in every field."],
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
  const mail = { name: field(data, "name"), email: field(data, "email"), text: field(data, "message") };
  const error = check(mail);
  return error === null ? { kind: "mail", mail } : invalid(error);
}

export function createLimiter(windowMs: number, max: number): Limiter {
  const hits = new Map<string, number[]>();
  return (key) => {
    const now = Date.now();
    const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
    recent.push(now);
    hits.set(key, recent);
    return recent.length > max;
  };
}
