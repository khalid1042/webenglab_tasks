// ============================================================
// LAB 6 - PART B, Step 3 (Task 7): src/Greeting.tsx
// ------------------------------------------------------------
// A COMPONENT is a function whose first parameter is its
// PROPS, and which returns JSX (HTML-like syntax).
//
// Props carry data DOWN from parent to child:
//   App renders <Greeting name="World" />
//   -> Greeting receives { name: "World" }
//   -> it returns <h1>Hello, World!</h1>
//
// This component owns NO state. Same props in = same JSX
// out, every time. That is "UI as a function of props".
// ============================================================

// Props type: this component needs one string called `name`
interface GreetingProps {
  name: string;
}

// { name } = destructuring: pull `name` straight out of props
export function Greeting({ name }: GreetingProps) {
  // JSX note: use className (not class) in JSX, because
  // `class` is a reserved word in JavaScript.
  return <h1 id="greeting">{`Hello, ${name}!`}</h1>;
}
