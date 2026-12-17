// Lead case studies: English copy, and no claim that its source contradicts.
// Usage: npm run test:unit
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const root = fileURLToPath(new URL("../../", import.meta.url));
const { projects } = await import("../../src/data/projects.ts");
const { diagrams } = await import("../../src/data/diagrams.ts");
const { album } = await import("../../src/data/pictures.ts");

const LEADS = ["gumon-monstask", "pilot-shortlink", "contextforge", "lorcana-cloud-playlab", "tawan-os-agent-harness", "chao-dom"];
// Thai names that may stay in Thai. Empty: no lead entry needs one today.
const ALLOWED_THAI = [];

const bySlug = (slug) => {
  const entry = projects.find((p) => p.slug === slug);
  assert.ok(entry, `${slug} exists`);
  return entry;
};

for (const slug of LEADS) {
  test(`${slug} has no Thai text`, () => {
    let text = JSON.stringify(bySlug(slug));
    for (const name of ALLOWED_THAI) text = text.replaceAll(name, "");
    assert.deepEqual(text.match(/[\u0E00-\u0E7F][^"]{0,40}/g) ?? [], []);
  });

  test(`${slug} explains itself with at least 6 pictures, all captioned or in a titled section`, () => {
    const p = bySlug(slug);
    const inSections = (p.sections ?? []).flatMap((s) => [s.image, ...(s.items ?? []).map((i) => i.image)]).filter(Boolean);
    const shots = album(p);
    const drawn = diagrams[slug] ?? {};
    assert.deepEqual(shots.filter((s) => !s.caption).map((s) => s.src), []);
    const titles = (p.sections ?? []).map((s) => s.title);
    assert.deepEqual(Object.keys(drawn).filter((t) => !titles.includes(t)), [], "every diagram has its section");
    const total = new Set([p.heroImage || p.thumbnail, ...inSections, ...shots.map((s) => s.src)]).size + Object.values(drawn).flat().length;
    assert.ok(total >= 6, `${total} pictures`);
  });

  test(`${slug} images exist in public/`, () => {
    const p = bySlug(slug);
    const images = [p.thumbnail, p.heroImage, ...p.gallery, ...(p.sections ?? []).map((s) => s.image)].filter((i) => i?.startsWith("/"));
    assert.deepEqual(images.filter((i) => !existsSync(`${root}public${i}`)), []);
    // The Next image optimizer answers 400 for a path with "&", so the file exists but never shows.
    assert.deepEqual(images.filter((i) => i.includes("&")), []);
  });
}

// Each pattern was on the site until 2026-12-16 and its source says otherwise.
const CONTRADICTED = {
  // STAGE3_EXPERIMENT_RESULTS.md: latency never measured, $10.29 billed in September, rules run in the browser, $connect checks no token
  "lorcana-cloud-playlab": [/100 ?ms/i, /\$0(\.00)?\b/, /3,129/, /100% (serverless|unbiased|true)/i, /crypto-grade/i, /zero trust/i, /CloudFront/i],
  // Not measured, or the count is different today
  "tawan-os-agent-harness": [/500\+/, /\b[56]0%/, /self-healing/i, /dynamic (high-tier )?model balancing/i],
  // Testers were second-year students, two dorms are compared, and the report proposes fixes without a second round
  // git blame and the team's report: one of six people, and the Editor tests are custom menu scripts
  "there-there-my-dear": [/architect(ed)?\b/i, /NUnit/i, /headless CI/i, /eliminat/i, /6\+/, /save-scum/i],
  // Never measured, or the team report says something else
  "drive-kmitl": [/50 ?ms/i],
  "redbull-f1-verstappen": [/60 ?fps/i, /awwwards/i],
  synchro: [/ไมโครวินาที/, /microsecond/i],
  "vps-tycoon": [/UI Developer/],
  "chao-dom": [/3 (target )?freshmen/i, /up to (three|3)/i, /clustering/i, /100%/],
};

for (const [slug, patterns] of Object.entries(CONTRADICTED)) {
  test(`${slug} makes no claim its source contradicts`, () => {
    const text = JSON.stringify(bySlug(slug));
    assert.deepEqual(patterns.filter((re) => re.test(text)).map(String), []);
  });
}

test("pages outside the case studies do not repeat those claims", () => {
  const wrong = [/youth unemployment/i, /nationwide/i, /AWS Serverless/, /dorm owners to understand/i];
  const files = readdirSync(`${root}src`, { recursive: true }).filter((f) => /\.tsx?$/.test(f));
  assert.ok(files.length > 20, "source files were found");
  const hits = files.flatMap((f) => {
    const source = readFileSync(`${root}src/${f}`, "utf8");
    return wrong.filter((re) => re.test(source)).map((re) => `${f}: ${re}`);
  });
  assert.deepEqual(hits, []);
});

const sources = readdirSync(`${root}src`, { recursive: true })
  .filter((f) => /\.(tsx?|css)$/.test(f))
  .map((f) => [f, readFileSync(`${root}src/${f}`, "utf8")]);

test("every project has its ink banner, small enough for a tile", () => {
  for (const { slug } of projects) {
    const file = `${root}public/ink/b-${slug}.webp`;
    assert.ok(existsSync(file), `${slug} has a banner`);
    assert.ok(statSync(file).size < 200_000, `${slug}: ${statSync(file).size} bytes`);
  }
});

test("HybriCareer is off the site (Tawan, 2026-12-16)", () => {
  assert.deepEqual(sources.filter(([, text]) => /hybricareer|bridgeai/i.test(text)).map(([f]) => f), []);
});

test("images used in src exist and stay under 1 MB", () => {
  const used = new Set(sources.flatMap(([, text]) => text.match(/\/(?:images|projects)\/[^"'`\n]+?\.(?:png|jpe?g|webp|gif|avif)/gi) ?? []).map(decodeURI));
  assert.ok(used.size > 100, `found ${used.size}`);
  const missing = [...used].filter((i) => !existsSync(`${root}public${i}`));
  const heavy = [...used].filter((i) => !missing.includes(i) && statSync(`${root}public${i}`).size > 1_000_000);
  assert.deepEqual({ missing, heavy }, { missing: [], heavy: [] });
});

test("every project says who made it, what I did, what it is built with and where the code is", () => {
  for (const p of projects) {
    assert.ok(p.team, `${p.slug}: team`);
    assert.ok(p.myPart?.length >= 2, `${p.slug}: my part`);
    assert.ok(p.techStack.length >= 3, `${p.slug}: stack`);
    assert.match(p.date, /20\d\d/, `${p.slug}: date`);
    // Either a repository, or the reason there is none. Never both, never neither.
    assert.ok(Boolean(p.githubUrl) !== Boolean(p.noSource), `${p.slug}: code`);
  }
});

test("the game page uses its playtest figures and has 6 or more captioned pictures", () => {
  const p = bySlug("there-there-my-dear");
  assert.match(JSON.stringify(p), /9 (players|testers)/);
  const shots = album(p);
  assert.deepEqual(shots.filter((s) => !s.caption).map((s) => s.src), []);
  assert.ok(shots.length + p.sections.filter((s) => s.image).length >= 6);
});
