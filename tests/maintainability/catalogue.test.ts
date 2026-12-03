import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseSettings } from "../../server/sync.ts";

test("Test 96: the settings, server/github.json, can be read", () => {
  assert.doesNotThrow(() => parseSettings(JSON.parse(readFileSync("server/github.json", "utf8"))));
});
