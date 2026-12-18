// Profile facts live in src/data/profile.ts and nowhere else.
// Usage: npm run test:unit
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const root = fileURLToPath(new URL("../../", import.meta.url));
const { profile, education, experience } = await import("../../src/data/profile.ts");

test("facts match the Master CV", () => {
  assert.equal(profile.name, "Thanatpat Promthong");
  assert.equal(profile.standing, "Third-year");
  assert.equal(profile.termGpa, "3.64");
  assert.equal(profile.gpax, "3.02");
  assert.equal(profile.internshipWindow, "6 Apr – 30 Jun 2027");
  assert.equal(education[0].dates, "Aug 2024 – Present");
  const dates = Object.fromEntries(experience.map((e) => [e.id, e.dates]));
  assert.equal(dates.gumon, "Jun – Aug 2026");
  assert.equal(dates["ta-oop"], "Nov 2025 – Apr 2026");
  assert.equal(dates.itcamp22, "Apr 29 – May 2, 2026");
  assert.equal(dates.openhouse, "Nov 28 – 29, 2025");
  assert.equal(dates["code-genius"], "Feb 2026 – Present");
  assert.equal(dates["login-engineering"], "Sep 2024 – Mar 2026");
});

test("the two teaching jobs are separate entries with their own subjects", () => {
  const codeGenius = experience.find((e) => e.id === "code-genius");
  const login = experience.find((e) => e.id === "login-engineering");
  assert.ok(codeGenius && login);
  assert.ok(!codeGenius.company.includes("Login") && !login.company.includes("Code Genius"));
  assert.deepEqual(codeGenius.tech.filter((t) => login.tech.includes(t)), []);
});

test("every experience entry has what both pages render", () => {
  assert.equal(new Set(experience.map((e) => e.id)).size, experience.length);
  for (const e of experience) {
    assert.ok(e.role && e.company && e.dates && e.summary, e.id);
  }
  assert.ok(experience.filter((e) => e.achievements.length).length >= 5);
});

test("no other source file hardcodes a profile fact", () => {
  const facts = [profile.email, profile.phone, profile.github, profile.linkedin, profile.termGpa, profile.gpax, "6 Apr"];
  const files = readdirSync(join(root, "src"), { recursive: true })
    .filter((f) => /\.tsx?$/.test(f) && f !== join("data", "profile.ts"));
  assert.ok(files.length > 20, "source files were found");
  const hits = files.flatMap((f) => {
    const text = readFileSync(join(root, "src", f), "utf8");
    // "github.com/<user>/<repo>" is a project link, not the profile link.
    return facts.filter((fact) => text.replaceAll(`${profile.github}/`, "").includes(fact)).map((fact) => `${f.split(sep).join("/")}: ${fact}`);
  });
  assert.deepEqual(hits, []);
});
