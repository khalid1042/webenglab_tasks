// ============================================================
// LAB 6 - PART B, Step 2 (Task 7): src/types.ts
// ------------------------------------------------------------
// The Slot type (from Lab 5) and the office-hours DATA.
//
// Key React idea: in React the data is plain TypeScript,
// NOT HTML. We keep the facts (day, times, room) as objects
// here, and components turn those objects into JSX/HTML.
// Same data, many possible views - the UI is a function
// of the data (and state).
// ============================================================

// TypeScript interface: the shape of ONE office-hours slot.
// Every slot object must have exactly these 4 string fields.
export interface Slot {
  day: string; // e.g. "Monday"
  start: string; // e.g. "10:00"
  end: string; // e.g. "11:00"
  room: string; // e.g. "Room 214"
}

// The actual data: two weekly office-hours slots.
// App.tsx imports this array and passes it down as props.
export const slots: Slot[] = [
  { day: "Monday", start: "10:00", end: "11:00", room: "Room 214" },
  { day: "Wednesday", start: "14:00", end: "15:00", room: "Room 214" },
];
