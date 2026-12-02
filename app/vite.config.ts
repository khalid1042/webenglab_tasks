// Vite config: enables the React plugin (JSX + fast refresh).
// Created by `npm create vite@latest app -- --template react-ts` (Task 6).
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // FIX (2026-12-02, "404 error" report): use RELATIVE asset
  // paths ("./assets/...") in the production build instead of
  // absolute ones ("/assets/..."). With absolute paths, opening
  // dist/index.html directly (file://) or hosting under a
  // sub-path (e.g. GitHub Pages) makes the browser request
  // /assets/... from the wrong place and return 404, so the
  // page stays blank. Relative paths work in `npm run preview`,
  // from file://, and under any sub-path. Task 11 evidence is
  // unchanged: View Source still shows only <div id="root">.
  base: "./",
});
