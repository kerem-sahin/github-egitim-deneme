import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("README'de Karşılama bölümü var", () => {
  const readme = readFileSync("README.md", "utf8");
  assert.match(readme, /## Karşılama\n\n.+/);
});
