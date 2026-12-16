// Gumon Token Explorer: counts, references, and what follows when one value changes.
import assert from "node:assert/strict";
import { test } from "node:test";

const { tokens, resolve, dependents, contrast, whatIf } = await import("../../src/data/gumon-tokens.ts");

const count = (tier) => tokens.filter((t) => t.tier === tier).length;

test("121 tokens in four tiers: 68 / 12 / 33 / 8", () => {
  assert.deepEqual(["brand", "alias", "mapped", "responsive"].map(count), [68, 12, 33, 8]);
  assert.equal(tokens.length, 121);
  assert.equal(new Set(tokens.map((t) => t.name)).size, 121, "names are unique");
});

test("every reference resolves to a raw value", () => {
  for (const t of tokens) assert.doesNotMatch(String(resolve(t.name).value), /[{}]/, t.name);
});

test("resolve returns the chain from the token to the brand value", () => {
  assert.deepEqual(resolve("mapped.surface.action.default"), {
    value: "#2563EB",
    chain: ["mapped.surface.action.default", "alias.color.primary.default", "brand.color.blue.600"],
  });
});

test("an unknown token or a loop throws", () => {
  assert.throws(() => resolve("mapped.nope"), /Unknown token/);
  assert.throws(() => resolve("alias.color.primary.default", { "alias.color.primary.default": "{alias.color.primary.default}" }), /loop/);
});

test("dependents lists tokens that point at a value, directly or through another token", () => {
  assert.deepEqual(dependents("alias.color.error.default"), ["mapped.text.error", "mapped.border.error"]);
  assert.ok(dependents("brand.color.red.600").includes("mapped.text.error"));
});

test("whatIf lists the changed tokens and nothing when the value is the original", () => {
  const changed = whatIf({ "alias.color.primary.default": "{brand.color.green.700}" });
  assert.deepEqual(changed, ["alias.color.primary.default", "mapped.surface.action.default"]);
  assert.deepEqual(whatIf({ "alias.color.primary.default": "{brand.color.blue.600}" }), []);
});

test("contrast follows the WCAG formula", () => {
  assert.equal(contrast("#FFFFFF", "#000000").toFixed(1), "21.0");
  assert.equal(contrast("#2563EB", "#FFFFFF").toFixed(2), "5.17");
});
