# Lab 06 — Rendering Strategies and the React Mental Model (Tasks 1–12)

All 12 tasks solved in one `web-engineering-lab` project, every code file fully commented.

## How to run

### Part A — Rendering demo (Tasks 1–5)

Open a terminal in the **project root** — the folder that contains `demo/` and
`app/`. If you cloned from GitHub that folder is `webenglab_tasks`; if you
unzipped the lab zip it is `web-engineering-lab`. Then:

```bash
node demo/build-static.mjs   # builds demo/dist/ssg.html (SSG build step)
node demo/server.mjs         # starts the demo server
```

Open http://localhost:3000 and click `/csr`, `/ssr`, `/ssg`, `/isr`, `/stream`.
Stop the server with `Ctrl+C`. Results are recorded in `RENDERING-NOTES.md`.

> Do NOT use `npm start` for Lab 6. The root `package.json` `start` script
> (`serve public`) belongs to the older lab setup and serves `public/` —
> Lab 6 routes like `/csr` return 404 there. Use the two `node demo/...`
> commands above.

### Part B — React app (Tasks 6–11)

```bash
cd app
npm install
npm run dev        # dev server (Vite prints the local URL)
```

For the production check (Task 11):

```bash
npm run build      # must finish with no TypeScript errors
npm run preview    # then View Source: body is only <div id="root"></div> = CSR
```

Run Lighthouse (Accessibility only) on the preview for the score-100 screenshot evidence.

> Note: stop the Part A demo server (port 3000) before Lab 7 work, and stop
> `npm run dev` with `Ctrl+C` when finished.

## What each task did — and where to see it

| Task | What was built | Files |
|---|---|---|
| **1** | `page.mjs` helpers + `build-static.mjs`; running the build produces `demo/dist/ssg.html` | `demo/page.mjs`, `demo/build-static.mjs`, `demo/dist/ssg.html` |
| **2** | Node server with `/csr`, `/ssr`, `/ssg`, `/isr`, `/stream` routes | `demo/server.mjs` |
| **3** | Refresh / View Source / Disable-JavaScript tests for the 4 page routes, recorded as a table | `RENDERING-NOTES.md` |
| **4** | `/stream` Network timing (TTFB ~0.001s vs total ~1.50s) + when streaming helps | `RENDERING-NOTES.md` |
| **5** | Strategy choices for a blog post (SSG), live stock dashboard (CSR), account page (SSR), justified by freshness/speed/cost | `RENDERING-NOTES.md` |
| **6** | Vite React-TS app scaffolded, boilerplate removed (no `App.css`/`index.css`/`assets/`), Lab 5 stylesheet in as `src/styles.css`, title "Web Engineering Lab" | `app/`, `app/src/main.tsx`, `app/src/styles.css`, `app/index.html` |
| **7** | `Slot` type + data; `Greeting` and `StatusMessage` components receiving data via props | `app/src/types.ts`, `app/src/Greeting.tsx`, `app/src/StatusMessage.tsx` |
| **8** | `SlotRow` with conditional `className="selected"` and `onToggle` callback prop (events up) | `app/src/SlotRow.tsx` |
| **9** | `SlotTable` mapping slots to rows with stable `key={slot.day}` | `app/src/SlotTable.tsx` |
| **10** | `App` with `useState` (state lifted up), immutable toggle, count derived from `booked.length`; booking tested | `app/src/App.tsx` |
| **11** | `npm run build` clean, preview View Source shows empty root → CSR, explained in notes | `RENDERING-NOTES.md` |
| **12** | Honest AI declaration (generated / reviewed / rejected) | `AI-USAGE.md` |

Pushed to GitHub: `khalid1042/webenglab_tasks` (`main`). Still yours to do for
submission evidence: take the Lighthouse (Accessibility = 100) screenshot on
the preview.

## Troubleshooting: 404 / blank page / server crash

- **404 on `/csr`, `/ssr`, …** — you are probably on the wrong server. Stop
  everything on port 3000 (`Ctrl+C`), then from the project root run
  `node demo/build-static.mjs` and `node demo/server.mjs`, and open
  http://localhost:3000. Do not use root `npm start` (old `serve public`).
- **`/ssg` says "has not been built yet"** — run `node demo/build-static.mjs`
  once, then refresh. (The server no longer crashes if the file is missing.)
- **Blank React page / 404 for `/assets/...`** — run the app through Vite
  (`cd app`, `npm run dev`, or `npm run build` + `npm run preview`), not by
  double-clicking `dist/index.html`. The build now uses relative asset paths,
  so preview and sub-path hosting both work.
- **"Port 3000 in use"** — another server (Lab 6 demo, Lab 7 Next.js, or
  `serve`) is still running. Stop it with `Ctrl+C` in its terminal first.

## The two big ideas (for the viva)

- **Part A — where is the HTML made?** CSR: in the browser after JS runs (empty shell, "Loading…"). SSR: on the server per request (fresh, changes every refresh). SSG: once at build time (frozen "Built at" time). ISR: static, regenerated after N seconds. Streaming: sent in chunks (fast first byte, slow total). Hydration is the JS "waking up" server-sent HTML to make it interactive — it costs time, and islands reduce that cost.
- **Part B — how do I describe the UI?** UI = f(state). Keep state (`booked`) in the nearest common parent (`App`), pass data down as props, report clicks up with callback props, update state immutably, and derive everything else (count, labels, classes) during render. No `querySelector`/`classList`/`textContent` — React updates the DOM.
