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
// ============================================================

import { createServer } from "node:http"; // Node's built-in HTTP server
import { readFileSync } from "node:fs"; // Reads the pre-built SSG file
import { page, time } from "./page.mjs"; // Shared page + time helpers

// sleep(ms): waits `ms` milliseconds without blocking.
// Used by /stream to delay the second chunk by 1.5 seconds.
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ISR cache: remembers the last generated ISR page (html)
// and WHEN it was made (madeAt, in milliseconds).
// Starts empty, so the first /isr visit generates it.
let isr = { html: "", madeAt: 0 };

// Create the server. This async function runs for EVERY request.
createServer(async (req, res) => {
  // Every route replies with HTML text
  res.setHeader("Content-Type", "text/html; charset=utf-8");

  if (req.url === "/csr") {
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
  } else if (req.url === "/ssr") {
    // ---------- SSR: Server-Side Rendering ----------
    // The server builds the FINISHED HTML for EVERY request,
    // calling time() fresh each time. The browser receives
    // complete HTML - no JavaScript needed to see the time.
    // Proof: View Source contains the time, it CHANGES on
    // every refresh, and it still works with JS disabled.
    res.end(page("SSR", `<p id="time">Rendered on the server at ${time()}</p>`));
  } else if (req.url === "/ssg") {
    // ---------- SSG: Static Site Generation ----------
    // The server does NO building here. It just reads and
    // sends the file that build-static.mjs made EARLIER.
    // Proof: the time is in View Source but NEVER changes
    // on refresh (it is the build time), and JS is not needed.
    // NOTE: run `node demo/build-static.mjs` first, or this
    // route errors because demo/dist/ssg.html does not exist.
    res.end(readFileSync("demo/dist/ssg.html"));
  } else if (req.url === "/isr") {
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
  } else if (req.url === "/stream") {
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
  } else {
    // ---------- Home page: list of links ----------
    // Any other address (including "/") shows a menu of the
    // five strategy routes so you can click through them.
    res.end(
      page(
        "Rendering demo",
        "<ul>" +
          ["csr", "ssr", "ssg", "isr", "stream"]
            .map((p) => `<li><a href="/${p}">/${p}</a></li>`)
            .join("") +
          "</ul>",
      ),
    );
  }
}).listen(3000, () => console.log("Demo running at http://localhost:3000"));
// listen(3000) = start accepting visitors on port 3000.
// Stop the server later with Ctrl+C.
