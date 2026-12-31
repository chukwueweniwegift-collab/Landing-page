// Select HTML elements 
const heading =
  document.querySelector("h1");
const paragraph =
  document.querySelector("p");
const button = 
  document.querySelector("button");
const list = document.querySelector("ul");
const image = document.querySelector("img");

// Change heading text
heading.textContent = "Hello from JavaScript!"; 

// Change paragraph text
paragraph.textContent = "JavaScript can change HTML content!";

// Change heading style
heading.style.colour = "burgurndy";

// Add a CSS class 
heading.classList.add("highlight");

// Create a new list item
const item = document.createElement("li");

item.textContent = "Learning DOM Manipulation";

list.append(item);

// Change image attribute 
image.alt = "JavaScript Coding image";
