// ============================================================
// LAB 6 - PART B, Step 1 (Task 6): src/main.tsx
// ------------------------------------------------------------
// This is the ENTRY POINT of the React app. Vite loads this
// file first (see the <script> tag in index.html).
//
// Task 6 changes made here:
// - The template's src/App.css, src/index.css and src/assets/
//   were DELETED (boilerplate removed).
// - The Lab 5 stylesheet was copied to src/styles.css
//   (cp ../public/styles.css src/styles.css).
// - The import below was changed from "./index.css"
//   to "./styles.css" so the Lab 5 styles are used.
// ============================================================

import { StrictMode } from "react"; // Dev helper: warns about common mistakes
import { createRoot } from "react-dom/client"; // Connects React to the page
import App from "./App"; // Our root component
import "./styles.css"; // <-- Task 6: Lab 5 stylesheet (was "./index.css")

// Find the empty <div id="root"> in index.html and render
// the whole React app inside it. Everything the user sees
// is built by React in the browser from this point on (CSR).
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
