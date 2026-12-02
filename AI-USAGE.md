# AI-USAGE.md

## Lab 6

- Generated: first drafts of `demo/page.mjs`, `demo/build-static.mjs`,
  `demo/server.mjs` (Part A), and the React components `types.ts`,
  `Greeting.tsx`, `StatusMessage.tsx`, `SlotRow.tsx`, `SlotTable.tsx`,
  `App.tsx` (Part B), plus the first draft of `RENDERING-NOTES.md`,
  following the Lab 6 statement step by step.
- Reviewed: read every line of the generated code; ran
  `node demo/build-static.mjs` and `node demo/server.mjs` and tested
  `/csr`, `/ssr`, `/ssg`, `/isr` (refresh, View Source, timing) and
  `/stream` (TTFB vs total time); ran `npm run build` in `app/`
  (no TypeScript errors) and `npm run preview`, confirming View Source
  shows only `<div id="root"></div>`; tested booking by clicking and
  with the keyboard (Tab + Enter/Space).
- Rejected: a suggestion to store the booked count in a separate
  `useState`; the count is derived from `booked.length` instead, so it
  can never disagree with the booked list. Also rejected keeping the
  Vite template's `App.css`/`index.css`; the lab requires deleting the
  boilerplate and using the Lab 5 stylesheet (`src/styles.css`).
