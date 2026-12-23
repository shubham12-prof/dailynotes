---
title: "DOM manipulation in JavaScript"
date: 2026-12-23
---

The DOM is the browser's live copy of an HTML page, made of objects that JavaScript can read and change.
Select an element
const title = document.querySelector("h1");        // first match
const items = document.querySelectorAll(".item");  // all matches (a NodeList)
const box = document.getElementById("box");        // by id

Change it
title.textContent = "Hello";           // change text (safe)
title.classList.add("highlight");      // add a CSS class
title.classList.toggle("hidden");      // add if missing, remove if present
title.style.color = "tomato";          // inline style
box.setAttribute("data-id", "42");     // set an attribute

Create and add elements
const li = document.createElement("li");
li.textContent = "New item";
document.querySelector("ul").append(li);   // add at the end
li.remove();                               // delete it

React to the user
document.querySelector("button").addEventListener("click", (event) => {
  console.log("Clicked", event.target);
});
What I learned
textContent is safer than innerHTML. innerHTML turns text into real HTML, so putting user input in it can allow script injection.
querySelectorAll returns a list I can loop over with forEach.
Use classList for changing looks, and keep the styles in CSS.
Event delegation: put one listener on a parent instead of one on every child. Check event.target to see which child was clicked. It also works for items added later.
The script must run after the HTML exists. Put it at the end of <body> or add the defer attribute.
One sentence to remember

Select an element, change it, and listen for events. Most DOM work is those three steps.
