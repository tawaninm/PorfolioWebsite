// Smoke test for the 2027 Career & Portfolio Upgrade.
// Usage: start the site (`npm run dev` or `npm start`), then
//   node tests/smoke/smoke.mjs [baseUrl]

import { education, experience } from "../../src/data/profile.ts";
import { plain } from "../../src/lib/text.ts";

const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const SLUG = "gumon-monstask";
const INTROGAME_SLUG = "there-there-my-dear";
const RESUME_PDFS = [
  "resumes/Resume_Thanatpat_Promthong_SWE_QA_2027.pdf",
  "resumes/Resume_Thanatpat_Promthong_AI_Solution_2027.pdf",
  "resumes/Resume_Thanatpat_Promthong_UXUI_Product_2027.pdf",
];

const results = [];
function check(name, ok, detail = "") {
  results.push({ name, ok });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
}

async function get(path) {
  const res = await fetch(base + path, { redirect: "follow" });
  return { status: res.status, html: await res.text() };
}

const home = await get("/");
const projectsPage = await get("/projects");
const caseStudy = await get(`/projects/${SLUG}`);
const introGame = await get(`/projects/${INTROGAME_SLUG}`);
const resume = await get("/resume");

// Gumon case study integrity
check("case study returns 200", caseStudy.status === 200, `got ${caseStudy.status}`);
for (const heading of [
  "Problem",
  "Context &amp; stakeholders",
  "User flow &amp; journey",
  "UI redesign",
  "Design system &amp; tokens",
  "Handoff to development",
  "What I learned",
]) {
  check(`case study has section "${heading}"`, caseStudy.html.includes(heading));
}
check("case study shows the token tiers (Brand 68)", caseStudy.html.includes("Brand 68"));
check("case study names the mentor", caseStudy.html.includes("Nop"));
check(
  "case study uses a MonsTask screenshot",
  caseStudy.html.includes(`/projects/${SLUG}/monstask-landing-hero-desktop.webp`) ||
    caseStudy.html.includes(encodeURIComponent(`/projects/${SLUG}/monstask-landing-hero-desktop.webp`)),
);

// New Project_IntroGame case study integrity
check("IntroGame case study returns 200", introGame.status === 200, `got ${introGame.status}`);
check("IntroGame has title There, There, My Dear", introGame.html.includes("There, There, My Dear"));
check("IntroGame references its play screenshot", decodeURIComponent(introGame.html.replace(/%(?![0-9A-F]{2})/gi, "%25")).includes("/projects/there-there-my-dear/play_07_combat_board.jpg"));

// Home, Projects & Resume positioning
check("home states the Experience Designer role", /Experience (\/ UX-UI )?Designer/.test(home.html));
check("home links the Gumon case study", home.html.includes(`/projects/${SLUG}`));
const firstSlug = projectsPage.html.match(/\/projects\/([a-z0-9-]+)/)?.[1];
check("Gumon is the first project on /projects", firstSlug === SLUG, `first: ${firstSlug}`);
check("/resume says Third-year", /Third-year/i.test(resume.html));
check("/resume shows availability 6 Apr to 30 Jun 2027", resume.html.includes("6 Apr") && resume.html.includes("30 Jun 2027"));

// All 3 tailored ATS PDFs served
for (const pdfPath of RESUME_PDFS) {
  const res = await fetch(`${base}/${pdfPath}`, { method: "HEAD" });
  check(`${pdfPath} is served`, res.status === 200, `got ${res.status}`);
  check(`/resume links ${pdfPath}`, resume.html.includes(pdfPath));
}

// /about and /resume tell the same story (dates and titles come from src/data/profile.ts)
const about = await get("/about");
const visible = (html) =>
  html.replace(/<script[\s\S]*?<\/script>|<!--[\s\S]*?-->|<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#x27;/g, "'");
const aboutText = visible(about.html);
const resumeText = visible(resume.html);
for (const job of experience) {
  const pages = job.achievements.length ? { "/about": aboutText, "/resume": resumeText } : { "/about": aboutText };
  for (const [name, text] of Object.entries(pages)) {
    check(`${name} shows "${job.role}" with ${job.dates}`, text.includes(plain(job.role)) && text.includes(plain(job.dates)));
  }
}
check("/about and /resume show the same study dates", aboutText.includes(plain(education[0].dates)) && resumeText.includes(plain(education[0].dates)));
check("/resume dates EasyDom 2026", /EasyDom[^]{0,60}2026/.test(resumeText));

// Old resume/CV links that may have been shared with companies land on /resume
for (const oldPdf of [
  "resume.pdf",
  "Resume_Thanatpat_Promthong.pdf",
  "Resume_Thanatpat_Promthong_Bluebik_2Page.pdf",
  "CV_Thanatpat_LINE_Strategy_2Page.pdf",
  "CV_Thanatpat_LINE_Strategy_WithPhoto.pdf",
]) {
  const res = await fetch(`${base}/${oldPdf}`, { redirect: "manual" });
  const location = res.headers.get("location") ?? "";
  check(`/${oldPdf} redirects to /resume`, res.status === 308 && new URL(location || "/", base).pathname === "/resume", `${res.status} ${location}`);
}

// No outdated strings or excluded project
for (const [name, html] of [["home", home.html], ["resume", resume.html], ["case study", caseStudy.html], ["projects", projectsPage.html]]) {
  check(`${name} has no "Second-year"`, !/Second-year/i.test(html));
  check(`${name} has no misspelled Thai name`, !html.includes("ธนภัทร พร้อมทอง"));
  check(`${name} has no excluded caregohospital`, !/caregohospital/i.test(html));
}

// External links in rendered pages are safe
for (const [name, html] of [["home", home.html], ["resume", resume.html], ["case study", caseStudy.html]]) {
  const blankLinks = html.match(/<a [^>]*target="_blank"[^>]*>/g) || [];
  const unsafe = blankLinks.filter((a) => !/rel="[^"]*noopener[^"]*"/.test(a));
  check(`${name} target=_blank links use noopener`, unsafe.length === 0, `${unsafe.length} unsafe`);
}

// Retired projects: old links land on the project list
for (const path of ["/projects/polygon-mesh", "/projects/hybricareer-ai"]) {
  const res = await fetch(`${base}${path}`, { redirect: "manual" });
  const location = res.headers.get("location") ?? "";
  check(`${path} redirects to /projects`, res.status === 308 && new URL(location || "/", base).pathname === "/projects", `${res.status} ${location}`);
}

// Engineering case studies: live links, source links, and who did what
for (const [slug, strings] of Object.entries({
  "pilot-shortlink": ["https://pilot-shortlink-a.pilot-shortlink-hash-cpu-spike.workers.dev", "pilot-shortlink-b.onrender.com", "https://github.com/tawaninm/pilot-shortlink", "58/58", "20/20", "What AI did and what I decided"],
  testdesk: ["https://testdesk-five.vercel.app", "https://github.com/tawaninm/testdesk", "228", "550", "conflict.webp", "tokens.webp", "What AI did and what I decided"],
  contextforge: ["https://contextforge-seven.vercel.app", "https://github.com/I-have-no-Enemy/ContextForge-", "197", "registry.webp", "What AI did and what I decided"],
  "lorcana-cloud-playlab": ["18,270", "166 to 231 s", "aws-architecture.webp", "not affiliated with or endorsed by Disney"],
  "tawan-os-agent-harness": ["1,513", "ticket-check.webp", "What AI did and what I decided"],
  "chao-dom": ["https://www.figma.com/proto/2nTtYi87yFHnPVftJ8BNt6/EasyDom", "Participant 3", "second round of testing"],
  "gumon-monstask": ["Token explorer", "mapped.surface.action.default", "v0.1 token file"],
})) {
  const page = await get(`/projects/${slug}`);
  for (const s of strings) check(`${slug} shows ${s}`, page.status === 200 && page.html.includes(s));
  check(`${slug} has no Thai text`, !/[\u0E00-\u0E7F]/.test(visible(page.html.replace(/<nav[\s\S]*?<\/nav>/g, "")).replaceAll("ธนัทภัทร พรหมทอง", "")));
}

// Every route and all 14 project detail pages return 200 with real content
const projectsHtml = projectsPage.html;
const slugs = [...new Set([...projectsHtml.matchAll(/href="\/projects\/([a-z0-9-]+)"/g)].map((m) => m[1]))];
check("projects page lists 17 projects", slugs.length === 17, `found ${slugs.length}`);
for (const path of ["/about", "/mini-work", "/workflows", "/activities", ...slugs.map((s) => `/projects/${s}`)]) {
  const page = await get(path);
  const text = page.html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, " ");
  check(`${path} shows no long dashes`, !/[–—]/.test(text));
  check(`${path} returns 200 with content`, page.status === 200 && text.replace(/\s+/g, " ").length > (path === "/mini-work" ? 150 : 500), `status ${page.status}`);

  // The optimizer answers 400 for some characters in a path, so a file that exists can still be a broken image
  const images = [...new Set([...page.html.matchAll(/src="(\/_next\/image\?url=[^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, "&").replace(/&#x27;/g, "'")))];
  const broken = (await Promise.all(images.map(async (src) => ((await fetch(`${base}${src}`)).ok ? null : src)))).filter(Boolean);
  check(`${path} images all load`, broken.length === 0, broken.join(" "));
}

// Verify all /activities optimized images return 200 (catches non-ASCII / Next Image optimizer 400s)
const activitiesPage = await get("/activities");
const activityImgSrcs = [
  ...new Set(
    [...activitiesPage.html.matchAll(/src="([^"]*\/images\/ACTIVITIES\/[^"]+|\/_next\/image\?url=[^"]*ACTIVITIES[^"]*)"/g)].map(
      (m) => m[1].replace(/&amp;/g, "&").replace(/&#x27;/g, "'"),
    ),
  ),
];
check("activities page renders 16 activity images", activityImgSrcs.length === 16, `found ${activityImgSrcs.length}`);
for (const imgSrc of activityImgSrcs) {
  const res = await fetch(`${base}${imgSrc}`);
  check(`activity image serves 200: ${imgSrc.slice(0, 80)}`, res.status === 200, `got ${res.status}`);
}

// Vercel Hobby allows 5,000 image transformations a month and each cache expiry counts again,
// so optimized pictures are kept for 31 days (plan.md section 12 of internship-2027-portfolio-plan)
const firstImage = home.html.match(/\/_next\/image\?url=[^"\s]+/)?.[0].replace(/&amp;/g, "&");
// next start sends the TTL to the browser; Vercel keeps it on its CDN and sends max-age=0, so there a second fetch must be a CDN HIT
const imageRes = firstImage ? await fetch(`${base}${firstImage}`) : null;
const imageCache = imageRes?.headers.get("cache-control") ?? "";
if (imageRes?.headers.has("x-vercel-cache")) {
  const again = (await fetch(`${base}${firstImage}`)).headers.get("x-vercel-cache");
  check("optimized pictures are cached on the Vercel CDN", again === "HIT", `second fetch x-vercel-cache: ${again}`);
} else {
  const maxAge = Number(imageCache.match(/max-age=(\d+)/)?.[1] ?? 0);
  check("optimized pictures are cached for 31 days", maxAge >= 2678400, imageCache || "no optimized picture on home");
}
check("no picture is offered at 3840 px", !home.html.includes("w=3840"));

// Security headers (OWASP A05) on pages and files
for (const path of ["/", "/projects/gumon-monstask", RESUME_PDFS[0]]) {
  const res = await fetch(`${base}/${path.replace(/^\//, "")}`, { method: "HEAD" });
  const h = (name) => res.headers.get(name) ?? "";
  check(`${path} sends nosniff`, h("x-content-type-options") === "nosniff");
  check(`${path} sends a referrer policy`, h("referrer-policy") === "strict-origin-when-cross-origin");
  check(`${path} cannot be framed`, h("x-frame-options") === "DENY" && /frame-ancestors 'none'/.test(h("content-security-policy")));
  check(`${path} turns off camera, microphone and location`, /camera=\(\)/.test(h("permissions-policy")) && /geolocation=\(\)/.test(h("permissions-policy")));
}

// Search and sharing: robots, sitemap, share pictures, structured data
const robots = await get("/robots.txt");
check("/robots.txt allows the site and names the sitemap", robots.status === 200 && /Allow: \//.test(robots.html) && robots.html.includes("/sitemap.xml"));
const sitemap = await get("/sitemap.xml");
const mapped = [...sitemap.html.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
check("/sitemap.xml lists every page and project", sitemap.status === 200 && ["/", "/workflows", "/resume", ...slugs.map((s) => `/projects/${s}`)].every((p) => mapped.includes(p)), `${mapped.length} urls`);
const meta = (html, prop) => html.match(new RegExp(`<meta (?:property|name)="${prop}" content="([^"]+)"`))?.[1];
for (const [path, html] of [["/", home.html], [`/projects/${SLUG}`, caseStudy.html]]) {
  const image = meta(html, "og:image");
  const res = image ? await fetch(base + new URL(image.replace(/&amp;/g, "&")).pathname) : null;
  check(`${path} has a share title, card and picture`, Boolean(meta(html, "og:title")) && meta(html, "twitter:card") === "summary_large_image" && res?.ok && res.headers.get("content-type") === "image/jpeg", image ?? "no og:image");
}
check(`/projects/${SLUG} shares its own picture`, meta(caseStudy.html, "og:image")?.endsWith(`/og/${SLUG}.jpg`));
const ld = home.html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
let person = null;
try { person = JSON.parse(ld ?? ""); } catch {}
check("home describes Tawan as a Person in JSON-LD", person?.["@type"] === "Person" && person?.name === "Thanatpat Promthong" && person?.sameAs?.length >= 2);

const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
