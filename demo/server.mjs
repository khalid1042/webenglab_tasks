// ============================================================
// LAB 6 - PART A, Step 3 (Task 2): demo/server.mjs
// ------------------------------------------------------------
// A tiny Node server (no framework) with ONE ROUTE per
// rendering strategy. Start it with:
//
//     node demo/server.mjs
//
// Then open http://localhost:3000 and visit each route:
//
//   /csr    Client-Side Rendering  - browser builds the page
//   /ssr    Server-Side Rendering  - server builds per request
//   /ssg    Static Site Generation - file built once, earlier
//   /isr    Incremental Static Regeneration - static, rebuilt
//           in the background after 5 seconds
//   /stream Streaming              - HTML sent in two chunks
//
// Before running it, PREDICT what each route will show.
// Then prove it with refresh + View Source + Disable
// JavaScript (results recorded in RENDERING-NOTES.md).
//
// FIX (2026-12-02, "404 error" report): the SSG file path
// is now resolved from THIS file's folder, not from the
// terminal's current folder, so the server works no matter
// where you start it from. A missing SSG file now shows a
// helpful page instead of crashing the server, query
// strings / trailing slashes are handled, and unknown
// addresses return a real 404 page with links.
// ============================================================

import { createServer } from "node:http"; // Node's built-in HTTP server
import { readFileSync } from "node:fs"; // Reads the pre-built SSG file
import { fileURLToPath } from "node:url"; // Turns this file's URL into a path
import { dirname, join } from "node:path"; // Builds a safe file path
import { page, time } from "./page.mjs"; // Shared page + time helpers

// Where is demo/dist/ssg.html? Next to THIS file (demo/dist/),
// wherever the project folder lives and wherever the terminal
// happens to be. (Before the fix this was the relative text
// "demo/dist/ssg.html", which only worked when the terminal
// was already in the project root - starting the server from
// inside demo/ crashed /ssg with ENOENT.)
const ssgFile = join(dirname(fileURLToPath(import.meta.url)), "dist", "ssg.html");

// sleep(ms): waits `ms` milliseconds without blocking.
// Used by /stream to delay the second chunk by 1.5 seconds.
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ISR cache: remembers the last generated ISR page (html)
// and WHEN it was made (madeAt, in milliseconds).
// Starts empty, so the first /isr visit generates it.
let isr = { html: "", madeAt: 0 };

// The route menu, shared by the home page and the 404 page.
const menu =
  "<ul>" +
  ["csr", "ssr", "ssg", "isr", "stream"]
    .map((p) => `<li><a href="/${p}">/${p}</a></li>`)
    .join("") +
  "</ul>";

// Create the server. This async function runs for EVERY request.
createServer(async (req, res) => {
  // Every route replies with HTML text
  res.setHeader("Content-Type", "text/html; charset=utf-8");

  // Read only the PATH part of the address, so "/csr?x=1"
  // still counts as /csr. Also drop a trailing slash, so
  // "/csr/" works too. (Before the fix, both fell through
  // to the home page and looked broken.)
  let pathname = new URL(req.url, "http://localhost").pathname;
  if (pathname.length > 1 && pathname.endsWith("/")) pathname = pathname.slice(0, -1);

  // Browsers ask for /favicon.ico automatically. Answer
  // "no content" quietly instead of sending a full page.
  if (pathname === "/favicon.ico") {
    res.writeHead(204);
    res.end();
    return;
  }

  if (pathname === "/csr") {
    // ---------- CSR: Client-Side Rendering ----------
    // The server sends an almost EMPTY SHELL: just "Loading…"
    // plus a <script>. The real content (the time) is created
    // by JavaScript IN THE BROWSER after the page loads.
    // Proof: View Source shows "Loading…", NOT the time.
    // With JavaScript disabled, the page is stuck on "Loading…".
    res.end(
      page(
        "CSR",
        '<p id="time">Loading…</p>',
        `<script>document.getElementById("time").textContent = "Rendered in the browser at " + new Date().toLocaleTimeString();</script>`,
      ),
    );
  } else if (pathname === "/ssr") {
    // ---------- SSR: Server-Side Rendering ----------
    // The server builds the FINISHED HTML for EVERY request,
    // calling time() fresh each time. The browser receives
    // complete HTML - no JavaScript needed to see the time.
    // Proof: View Source contains the time, it CHANGES on
    // every refresh, and it still works with JS disabled.
    res.end(page("SSR", `<p id="time">Rendered on the server at ${time()}</p>`));
  } else if (pathname === "/ssg") {
    // ---------- SSG: Static Site Generation ----------
    // The server does NO building here. It just reads and
    // sends the file that build-static.mjs made EARLIER.
    // Proof: the time is in View Source but NEVER changes
    // on refresh (it is the build time), and JS is not needed.
    // NOTE: run `node demo/build-static.mjs` first. If the
    // file is missing we now explain that on the page
    // instead of crashing the whole server.
    try {
      res.end(readFileSync(ssgFile));
    } catch {
      res.end(
        page(
          "SSG",
          "<p>The SSG file has not been built yet.</p>" +
            "<p>Stop this server (Ctrl+C), run <code>node demo/build-static.mjs</code> " +
            "from the project folder, then start the server again with " +
            "<code>node demo/server.mjs</code> and refresh this page.</p>" +
            menu,
        ),
      );
    }
  } else if (pathname === "/isr") {
    // ---------- ISR: Incremental Static Regeneration ----------
    // Like SSG (serve a cached page), BUT if the cached page
    // is older than 5 seconds (5000 ms), regenerate it first.
    // Proof: refresh quickly = same time; wait >5s and
    // refresh = new "Regenerated at ..." time. JS not needed.
    if (Date.now() - isr.madeAt > 5000) {
      isr = {
        html: page("ISR", `<p id="time">Regenerated at ${time()}</p>`),
        madeAt: Date.now(),
      };
    }
    res.end(isr.html);
  } else if (pathname === "/stream") {
    // ---------- Streaming ----------
    // The server sends the HTML in PIECES (chunks) as each
    // piece is ready, instead of waiting for the whole page.
    // res.write() sends chunk 1 NOW (heading + first line),
    // then we wait 1.5s, then res.end() sends chunk 2.
    // The browser renders chunk 1 immediately - you see the
    // heading at once and the second paragraph ~1.5s later.
    // Proof: in the Network panel, time-to-first-byte is
    // small but the TOTAL time is ~1.5s longer.
    res.write(
      '<!doctype html><html lang="en"><head><meta charset="UTF-8" />' +
        "<title>Streaming</title></head><body><h1>Streaming</h1>" +
        "<p>First chunk: sent immediately.</p>",
    );
    await sleep(1500); // Pretend the second part is slow (e.g. a database)
    res.end("<p>Second chunk: sent 1.5 seconds later.</p></body></html>");
  } else if (pathname === "/") {
    // ---------- Home page: list of links ----------
    // The root address "/" shows a menu of the five
    // strategy routes so you can click through them.
    res.end(page("Rendering demo", menu));
  } else {
    // ---------- 404: unknown address ----------
    // Anything else is a real 404 (status 404) with links
    // back to the working routes, so a wrong address is
    // obvious instead of silently showing the home page.
    res.writeHead(404);
    res.end(
      page(
        "404 Not Found",
        `<p>There is no page at <code>${pathname}</code>. Try one of these:</p>` + menu,
      ),
    );
  }
}).listen(3000, () => console.log("Demo running at http://localhost:3000"));
// listen(3000) = start accepting visitors on port 3000.
// Stop the server later with Ctrl+C.
