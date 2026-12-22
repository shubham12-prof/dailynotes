---
title: "React: remembering values with useState"
date: 2026-12-22
---

A normal variable inside a React component is reset every time the component re-renders, and changing it does not update the screen. useState fixes both problems.

import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
What I learned
useState(0) returns two things: the current value (count) and a function to change it (setCount). 0 is the starting value.
Calling setCount tells React to render the component again with the new value.
Never change state directly (count = count + 1). React will not notice, and the screen will not update.
If the new value depends on the old one, use the function form: setCount((c) => c + 1). It stays correct even when several updates happen together.
For arrays and objects, make a new copy instead of changing the old one: setItems([...items, newItem]).
Only call hooks at the top level of a component, never inside if or loops.
