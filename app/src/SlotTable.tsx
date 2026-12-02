// ============================================================
// LAB 6 - PART B, Step 5 (Task 9): src/SlotTable.tsx
// ------------------------------------------------------------
// Turns the slots ARRAY into table ROWS using map():
// one <SlotRow> per slot object.
//
// Each row needs a stable `key` so React can tell rows
// apart between renders (which row changed? which stayed?).
// We use key={slot.day} because the day is unique per slot.
// Without a key (or with a changing key like the array
// index after sorting), React can mix up rows.
//
// This component also owns no state. It just passes props
// through: booked (the list from App) is turned into a
// per-row boolean with booked.includes(slot.day).
// ============================================================

import { SlotRow } from "./SlotRow"; // One row component
import type { Slot } from "./types"; // The Slot type

interface SlotTableProps {
  slots: Slot[]; // All slots to show
  booked: string[]; // Days currently booked, e.g. ["Monday"]
  onToggle: (day: string) => void; // Passed straight down to each row
}

export function SlotTable({ slots, booked, onToggle }: SlotTableProps) {
  return (
    <table>
      <caption>Weekly office hours</caption>
      <thead>
        <tr>
          <th scope="col">Day</th>
          <th scope="col">Time</th>
          <th scope="col">Location</th>
          <th scope="col">Book</th>
        </tr>
      </thead>
      <tbody>
        {/* map: array of Slot objects -> array of <SlotRow> elements.
            booked.includes(slot.day) answers "is THIS row booked?" */}
        {slots.map((slot) => (
          <SlotRow
            key={slot.day}
            slot={slot}
            booked={booked.includes(slot.day)}
            onToggle={onToggle}
          />
        ))}
      </tbody>
    </table>
  );
}
