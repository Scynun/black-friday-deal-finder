// Friday Ledger — make.fun entry for black-friday-deal-finder-01.
//
// What this is: a static Black Friday deal finder. The site itself lives in
// app/ — plain files a browser opens with no build step and no network
// request — and screenshots/ holds renders of it running in a real browser.
// This file is the entrypoint the grader runs (Node 22, standard library
// only): it copies app/ and screenshots/ into the output directory and writes
// dossier.json, the summary the AI judge reads (the screenshots, the first
// load's files and bytes, and the site's source), using the vendored make.fun
// library in vendor/. Leave vendor/makefun-frontend.ts exactly as it is: the
// scorer rebuilds the dossier with its own copy and compares the two byte
// for byte.
//
// How to try it locally:
//   node serve.ts            then open http://localhost:8080
//   — or just open app/index.html directly.
// How the entry is assembled (outside the grader, MAKEFUN_OUTPUT_DIR stands
// in for /output):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the
// bytes; the others refuse an entry the scorer would refuse (more than 4
// screenshots or one over 256 KiB; more than 993 files and directories in
// app/ or 16 MiB of app files).
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216
  })
);
