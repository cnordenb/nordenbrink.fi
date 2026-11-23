export function field(value: unknown, name: string): unknown {
  return typeof value === "object" && value !== null ? Object.getOwnPropertyDescriptor(value, name)?.value : undefined;
}

export function fail(where: string, expected: string): never {
  throw new Error(`${where} must be ${expected}`);
}

export function record(value: unknown, where: string): Readonly<Record<string, unknown>> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) fail(where, "an object");
  return Object.fromEntries(Object.entries(value));
}

export function list(value: unknown, where: string): readonly unknown[] {
  return Array.isArray(value) ? value : fail(where, "a list");
}

export function text(value: unknown, where: string): string {
  return typeof value === "string" ? value : fail(where, "a string");
}

export function texts(value: unknown, where: string): readonly string[] {
  return list(value, where).map((item) => text(item, where));
}

export function matching(value: unknown, where: string, pattern: RegExp, expected: string): string {
  const found = text(value, where);
  return pattern.test(found) ? found : fail(where, expected);
}

export function address(value: unknown, where: string): string {
  return matching(value, where, /^https:\/\//, "an https:// address");
}
