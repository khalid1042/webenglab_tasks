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
// ============================================================

import { mkdirSync, writeFileSync } from "node:fs"; // Node file APIs (build-time only)
import { page, time } from "./page.mjs"; // Our shared helpers

// Create the output folder demo/dist if it does not exist yet.
// { recursive: true } = create parent folders too, and do
// not error if the folder already exists.
mkdirSync("demo/dist", { recursive: true });

// Build the SSG page NOW (at build time) and save it as a file.
// time() is called here, once - so "Built at ..." shows the
// moment this script ran, not the moment someone visits.
writeFileSync(
  "demo/dist/ssg.html",
  page("SSG", `<p id="time">Built at ${time()}</p>`),
);

// Confirm in the terminal that the build worked
console.log("Wrote demo/dist/ssg.html");
