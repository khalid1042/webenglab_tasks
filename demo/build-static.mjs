// ============================================================
// LAB 6 - PART A, Step 2 (Task 1): demo/build-static.mjs
// ------------------------------------------------------------
// This is the "BUILD STEP" of SSG (Static Site Generation).
// It runs ONCE, before the server ever starts:
//
//     node demo/build-static.mjs
//
// It writes ONE finished HTML file: demo/dist/ssg.html
// After that, the server just hands out that same file to
// every visitor. The time inside it is FROZEN at build time
// and never changes until you run this build again.
//
// That is the SSG trade-off:
// - Good: super fast + cheap (just serve a file)
// - Cost: stale until rebuilt
//
// FIX (2026-12-02, "404 error" report): the output path is
// now resolved from THIS file's folder, not from the
// terminal's current folder, so the build always writes
// demo/dist/ssg.html in the right place.
// ============================================================

import { mkdirSync, writeFileSync } from "node:fs"; // Node file APIs (build-time only)
import { fileURLToPath } from "node:url"; // Turns this file's URL into a path
import { dirname, join } from "node:path"; // Builds a safe file path
import { page, time } from "./page.mjs"; // Our shared helpers

// Output folder = dist/ next to THIS file (i.e. demo/dist/),
// wherever the terminal happens to be. (Before the fix this
// was the relative text "demo/dist", which created a wrong
// nested folder when run from inside demo/.)
const outDir = join(dirname(fileURLToPath(import.meta.url)), "dist");

// Create the output folder if it does not exist yet.
// { recursive: true } = create parent folders too, and do
// not error if the folder already exists.
mkdirSync(outDir, { recursive: true });

// Build the SSG page NOW (at build time) and save it as a file.
// time() is called here, once - so "Built at ..." shows the
// moment this script ran, not the moment someone visits.
writeFileSync(
  join(outDir, "ssg.html"),
  page("SSG", `<p id="time">Built at ${time()}</p>`),
);

// Confirm in the terminal that the build worked
console.log("Wrote demo/dist/ssg.html");
