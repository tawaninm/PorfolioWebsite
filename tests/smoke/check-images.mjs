// Checks that every image path referenced in src/data exists under public/.
// Usage: node tests/smoke/check-images.mjs
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const data = join(root, "src/data");
const source = readdirSync(data, { recursive: true }).filter((f) => f.endsWith(".ts")).map((f) => readFileSync(join(data, f), "utf8")).join("\n");
const paths = [...new Set(source.match(/"\/[^"]+\.(?:png|jpe?g|webp|gif|svg|avif)"/gi) || [])].map((p) => p.slice(1, -1));

let missing = 0;
for (const p of paths) {
  const file = join(root, "public", decodeURIComponent(p));
  if (!existsSync(file)) {
    missing++;
    console.log(`MISSING  ${p}`);
  }
}
console.log(`\n${paths.length - missing}/${paths.length} image paths exist`);
process.exit(missing ? 1 : 0);
