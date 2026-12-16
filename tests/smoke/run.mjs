// Serves the production build on its own port, runs smoke.mjs against it, then stops it.
// Usage: npm run build && npm run smoke
import { spawn, spawnSync } from "node:child_process";

const port = process.env.SMOKE_PORT || "3097";
const base = `http://localhost:${port}`;

if (await fetch(base).then(() => true, () => false)) {
  console.error(`Port ${port} is already in use, so the test would hit another server. Set SMOKE_PORT.`);
  process.exit(1);
}

const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", port], { stdio: "inherit" });
let code = 1;
try {
  let ready = false;
  for (let i = 0; i < 60 && !ready && server.exitCode === null; i++) {
    ready = await fetch(base).then((r) => r.ok, () => false);
    if (!ready) await new Promise((r) => setTimeout(r, 500));
  }
  if (ready) code = spawnSync(process.execPath, ["tests/smoke/smoke.mjs", base], { stdio: "inherit" }).status ?? 1;
  else console.error("next start did not become ready; run npm run build first");
} finally {
  server.kill();
}
process.exit(code);
