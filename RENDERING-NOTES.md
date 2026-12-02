# Lab 6 — Rendering Notes

Part A demo: `node demo/build-static.mjs` then `node demo/server.mjs`,
open http://localhost:3000. Each route was refreshed twice (2 seconds apart;
for ISR, again after waiting more than 5 seconds), checked with
View Page Source (Ctrl+U), and reloaded with JavaScript disabled
(DevTools → Ctrl+Shift+P → "Disable JavaScript").

## Task 3 — Test results for /csr, /ssr, /ssg, /isr

| Route | Does the source contain the time? | Does it change on refresh? | Works with JavaScript off? | What I saw |
|---|---|---|---|---|
| `/csr` | **No** — source only has `<p id="time">Loading…</p>` and a `<script>` | Yes, on screen (the browser re-runs the script and prints a new "Rendered in the browser at …" time) | **No** — stuck on "Loading…" forever | The server sends an empty shell; JavaScript in the browser builds the real content. |
| `/ssr` | **Yes** — "Rendered on the server at …" is in the source | **Yes, every refresh** (e.g. 11:21:18 → 11:21:20) | **Yes** — full page, time visible | The server builds fresh HTML for every request. |
| `/ssg` | **Yes** — "Built at …" is in the source | **No, never** (same build time on every refresh) | **Yes** — full page, time visible | HTML was built once by `build-static.mjs`; the server only serves the file. |
| `/isr` | **Yes** — "Regenerated at …" is in the source | **Only after >5 seconds** (quick refreshes show the same time; after waiting 6s it regenerated) | **Yes** — full page, time visible | Static page, but regenerated in the background when it is older than 5 seconds. |

### Why this happens (where and when the HTML is produced)

- **CSR** — HTML is produced **in the browser, after** the JavaScript downloads and runs. The server's reply is just a shell, so View Source has no real content and search engines / no-JS visitors see "Loading…".
- **SSR** — HTML is produced **on the server, at request time**, once per visit. Always fresh, but the server does work on every visit.
- **SSG** — HTML is produced **at build time**, once, and saved as a file. Fastest and cheapest to serve, but stale until the next build.
- **ISR** — HTML is produced at build time like SSG, then **rebuilt in the background after N seconds** (5s in this demo). Mostly static speed with limited staleness.
- **Streaming** — HTML is produced on the server but **sent in pieces as each piece is ready** (see Task 4).
- **Islands** — static HTML for the page, with JavaScript (and hydration) only for the few interactive "islands". (Not in this demo server; it needs a framework.)

### Hydration (in my own words)

With SSR or SSG the server sends finished HTML, so the user sees content immediately — but the page is not interactive until the framework's JavaScript downloads and "hydrates" it, attaching event handlers to the existing elements. Hydration has a cost: the more JavaScript a page ships, the longer it takes to become interactive. Islands reduce that cost by hydrating only the interactive components instead of the whole page.

## Task 4 — /stream in the Network panel

- **Time to first byte (TTFB): ~0.001 s** — the first chunk (heading + "First chunk: sent immediately.") arrives almost instantly.
- **Total time: ~1.50 s** — the request stays open until the second chunk arrives 1.5 seconds later.

The heading appears at once and the second paragraph about a second and a half later: the browser renders each piece as it arrives.

**When streaming helps:** streaming helps when a page has a fast shell (header, layout, main text) but one slow part (e.g. data from a database) — the user sees and can read most of the page immediately instead of staring at a blank screen while everything waits for the slowest piece.

## Task 5 — Choosing a strategy (freshness, speed, cost)

| Page | Strategy I pick | Justification |
|---|---|---|
| **A blog post** | **SSG** (or ISR if posts are edited often) | A blog post is the same for every reader and rarely changes, so build it once at publish time: fastest to load, cheapest to serve (a static file), and best for search engines because the full text is in the HTML. Freshness cost is acceptable — rebuild (or ISR-regenerate) when the post is edited. |
| **A live stock-price dashboard** | **CSR** (with data fetched/updated by JavaScript; SSR shell optional) | Prices change every second and the user is logged in and interacting, so the page must update continuously in the browser — that is exactly what CSR/JavaScript is for. SEO does not matter for a logged-in dashboard. SSG/ISR would be stale the moment they were built, and pure SSR would need a full reload for every price change. |
| **A user's account page** | **SSR** (or CSR after login) | The page is personalised (different for every user) and must always show current data (balance, orders), so it cannot be a shared static file. SSR builds fresh, personal HTML on the server per request, which is also better for first paint and security (private data never baked into a public static file). Cost: server work per visit, which is justified because the content is private and fresh. |

## Task 11 — The Vite React app is CSR (Part B)

After `npm run build` + `npm run preview`, View Source on the preview shows
only `<div id="root"></div>` in the body — no heading, no table.
That proves the Part B app is **client-side rendered**, exactly like the
`/csr` route in Part A: the server sends an empty shell and React's
JavaScript builds the whole UI in the browser. Consequences: with
JavaScript disabled the app page is blank, and search engines see no
content in the initial HTML — acceptable for a logged-in interactive
app, wrong for public content. Next week's Next.js lab (Lab 7) joins
the two halves by letting the same React components render on the server.
