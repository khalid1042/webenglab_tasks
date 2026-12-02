// ============================================================
// LAB 6 - PART B, Step 6 (Task 10): src/App.tsx
// ------------------------------------------------------------
// THE REACT MENTAL MODEL - the main idea of this lab:
//
//   UI = f(state)   "the screen is a function of state"
//
// In Lab 4 you changed the page step by step: find the row,
// toggle a class, set the status text. React turns this
// round. You keep a piece of STATE ("which days are
// booked") and describe the UI for ANY state. When the
// state changes, React re-runs the components and updates
// the DOM for you.
//
// STATE LIVES HERE, in App, because App is the NEAREST
// COMMON PARENT of everything that needs it:
// - SlotTable needs to know which rows are booked
// - StatusMessage needs the count
// Moving state up to the common parent is called
// "LIFTING STATE UP". Children get data via props and
// report events via callback props (onToggle).
//
// Check (Step 7): click the buttons - rows highlight,
// labels switch Select/Cancel, and the status updates.
// Notice what is MISSING: no querySelector, no classList,
// no textContent. React does all DOM work.
// ============================================================

import { useState } from "react"; // React hook for component state
import { Greeting } from "./Greeting"; // <h1>Hello, World!</h1>
import { SlotTable } from "./SlotTable"; // The office-hours table
import { StatusMessage } from "./StatusMessage"; // "X of Y slots booked."
import { slots } from "./types"; // The slot data (plain TypeScript)

export default function App() {
  // STATE: the list of booked days, e.g. [] -> ["Monday"].
  // useState<string[]>([]) = start with an empty list.
  // `booked` is the current value; `setBooked` changes it
  // AND tells React to re-render everything that uses it.
  const [booked, setBooked] = useState<string[]>([]);

  // toggle(day): book the day if it is not booked,
  // un-book it if it is. Called by SlotRow via onToggle.
  function toggle(day: string) {
    setBooked((current) =>
      current.includes(day)
        ? // Already booked -> build a NEW array WITHOUT this day
          current.filter((d) => d !== day)
        : // Not booked -> build a NEW array WITH this day added
          [...current, day],
    );
    // IMPORTANT: the update builds a NEW array and never
    // changes the old one (immutable update). React compares
    // old vs new state to decide what to re-render; mutating
    // the old array (e.g. push) would confuse that check.
  }

  // NOTE: the count is CALCULATED from booked.length below
  // (count={booked.length}) instead of being stored in a
  // second piece of state. One source of truth = the count
  // can never disagree with the actual booked list.

  return (
    // <>...</> is a Fragment: groups elements without
    // adding an extra <div> to the page.
    <>
      {/* Skip link: keyboard users can jump to the content */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header>
        {/* Props DOWN: App passes name="World" to Greeting */}
        <Greeting name="World" />
      </header>

      <main id="main-content">
        <section aria-labelledby="schedule-heading" id="schedule">
          <h2 id="schedule-heading" className="span-all">
            Office Hours
          </h2>

          {/* Props DOWN: slots + booked list + toggle callback.
              Events UP: rows call onToggle -> toggle() here. */}
          <SlotTable slots={slots} booked={booked} onToggle={toggle} />

          {/* count is derived, not stored: booked.length */}
          <StatusMessage count={booked.length} total={slots.length} />
        </section>
      </main>

      <footer>
        <address>Contact your instructor for help.</address>
      </footer>
    </>
  );
}
