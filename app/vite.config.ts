// Vite config: enables the React plugin (JSX + fast refresh).
// Created by `npm create vite@latest app -- --template react-ts` (Task 6).
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});
