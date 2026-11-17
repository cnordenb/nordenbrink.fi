import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseCatalogue } from "../../src/portfolio/catalogue.ts";
import { field } from "../../src/fields.ts";

test("Test 62: every project in the catalogue, web/portfolio/projects.json, can be read", () => {
  const data: unknown = JSON.parse(readFileSync("web/portfolio/projects.json", "utf8"));
  const listed = field(data, "projects");
  assert.equal(parseCatalogue(data).projects.length, Array.isArray(listed) ? listed.length : -1);
});
