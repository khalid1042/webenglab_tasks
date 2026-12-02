// ============================================================
// LAB 6 - PART B, Step 4 (Task 8): src/SlotRow.tsx
// ------------------------------------------------------------
// One table ROW for one slot. This component owns NO state:
// it is given a slot and whether it is booked, and it
// returns one <tr>. When its button is clicked, it does
// NOT change anything itself - it REPORTS the click upward
// by calling the onToggle callback prop.
//
// The React data flow (Figure 2 in the lab sheet):
//   State lives in App
//   Props flow DOWN:  App -> SlotTable -> SlotRow
//   Events flow UP:   SlotRow -> (onToggle) -> App
//
// The row's class and the button label are DECIDED BY THE
// PROPS - change the `booked` prop and React re-renders
// this row automatically. No querySelector, no classList,
// no textContent (that was the Lab 4 way).
// ============================================================

import type { Slot } from "./types"; // The Slot type (type-only import)

interface SlotRowProps {
  slot: Slot; // The data for this row (day, times, room)
  booked: boolean; // Is this day currently booked?
  onToggle: (day: string) => void; // Callback: tell App "this day was clicked"
}

export function SlotRow({ slot, booked, onToggle }: SlotRowProps) {
  // Button label depends on state: booked -> "Cancel",
  // not booked -> "Select"
  const action = booked ? "Cancel" : "Select";

  return (
    // Conditional className: booked rows get class "selected"
    // (highlighted in styles.css); otherwise no class at all.
    <tr className={booked ? "selected" : undefined}>
      <th scope="row">{slot.day}</th>
      <td>
        {/* <time> with dateTime = machine-readable time */}
        <time dateTime={slot.start}>{slot.start}</time>–
        <time dateTime={slot.end}>{slot.end}</time>
      </td>
      <td>{slot.room}</td>
      <td>
        <button
          type="button"
          // aria-label gives screen readers "Select Monday"
          // instead of just "Select" (accessibility)
          aria-label={`${action} ${slot.day}`}
          // onClick reports the click UP to App via onToggle.
          // SlotRow changes no state itself.
          onClick={() => onToggle(slot.day)}
        >
          {action}
        </button>
      </td>
    </tr>
  );
}
