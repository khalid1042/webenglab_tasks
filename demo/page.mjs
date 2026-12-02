// ============================================================
// LAB 6 - PART A, Step 1 (Task 1): demo/page.mjs
// ------------------------------------------------------------
// This file has TWO small helper functions used by every
// rendering-strategy route in server.mjs and by the SSG
// build script (build-static.mjs).
//
//   page(title, body, script) -> wraps content in a full HTML page
//   time()                     -> returns the current time as text
//
// The current TIME is our test signal: by watching whether
// the time changes on refresh (and whether it is even in
// View Source), we can PROVE where/when the HTML was made.
// ============================================================

// page(): builds a complete HTML document from parts.
// - title  : used for both <title> (browser tab) and <h1> (heading)
// - body   : the page content (HTML string)
// - script : optional <script> block (default "" = no script).
//            Only the CSR route passes a script, because only
//            CSR needs JavaScript in the browser to finish the page.
export const page = (title, body, script = "") => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>${title}</title>
  </head>
  <body>
    <h1>${title}</h1>
    ${body}
    ${script}
  </body>
</html>
`;

// time(): returns the current time, e.g. "11:42:07 AM".
// WHO calls this function tells us the strategy:
// - SSG: called once at BUILD time (build-static.mjs)
// - SSR: called on the server for EVERY request
// - ISR: called on the server only when the cached page is stale
// - CSR: never called on the server - the browser's own
//        JavaScript makes its own time instead
export const time = () => new Date().toLocaleTimeString();
