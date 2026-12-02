// ============================================================
// LAB 6 - PART B, Step 3 (Task 7): src/StatusMessage.tsx
// ------------------------------------------------------------
// Shows "X of Y slots booked." under the table.
//
// It receives TWO props from App:
//   count = booked.length  (calculated in App, NOT stored
//                           twice - see App.tsx comments)
//   total = slots.length
//
// role="status" makes screen readers announce the text
// when it changes (accessibility) - this helps the
// Lighthouse Accessibility score reach 100 (Task 11).
// ============================================================

// Props type: two numbers, count and total
interface StatusMessageProps {
  count: number; // How many slots are currently booked
  total: number; // How many slots exist in total
}

export function StatusMessage({ count, total }: StatusMessageProps) {
  return (
    // className (not class) in JSX. "span-all" stretches it
    // across the grid; "text-muted" greys it (styles.css).
    <p id="status" role="status" className="span-all text-muted">
      {count} of {total} slots booked.
    </p>
  );
}
