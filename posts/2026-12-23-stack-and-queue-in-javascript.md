---
title: "Stack and queue in JavaScript"
date: 2026-12-23
---

Both are lists with rules about which item comes out first.

Stack: last in, first out (LIFO)

Like a pile of plates: you add and remove from the top.

const stack = [];
stack.push("a");     // ["a"]
stack.push("b");     // ["a", "b"]
stack.pop();         // "b"  (the last one added)
stack[stack.length - 1]; // peek at the top without removing: "a"
Used for: undo, the browser's back button, checking matching brackets, and the function call stack.

Queue: first in, first out (FIFO)

Like a line at a shop: the first person in line is served first.

const queue = [];
queue.push("a");     // add to the back
queue.push("b");
queue.shift();       // "a"  (remove from the front)

Used for: print jobs, task scheduling, and breadth-first search.

Example: are the brackets balanced?
function isBalanced(text) {
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const stack = [];

  for (const char of text) {
    if ("([{".includes(char)) stack.push(char);
    else if (pairs[char]) {
      if (stack.pop() !== pairs[char]) return false;
    }
  }
  return stack.length === 0;
}

isBalanced("{[()]}"); // true
isBalanced("{[(])}"); // false

What I learned
A JavaScript array works as a stack with push and pop, both fast.
shift works as a queue's remove, but it moves every other item, so it is slow for very large queues. A linked list or two pointers is faster.
The only difference between the two is which end you take from.
One sentence to remember

Stack: last in, first out. Queue: first in, first out.
