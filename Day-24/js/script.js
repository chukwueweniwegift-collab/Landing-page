
// Select HTML elements
const heading = document.querySelector("h1");
const paragraph = document.querySelector("p");
const button = document.querySelector("button");
const list = document.querySelector("ul");
const image = document.querySelector("img");

// Change heading text
heading.textContent = "Hello from JavaScript!";

// Change paragraph text
paragraph.textContent = "JavaScript can change HTML content!";

// Change a style directly
button.style.border = "2px solid #5C1028";

// Add a CSS class
heading.classList.add("highlight");

// Toggle a CSS class on and off
paragraph.classList.toggle("highlight");

// Remove a CSS class
paragraph.classList.remove("highlight");

// Change an HTML attribute
image.setAttribute("alt", "JavaScript coding image");

// Create a new element
const item = document.createElement("li");

item.textContent = "Learning DOM Manipulation";

// Add the new item to the list
list.append(item);

// Mood changer preview
heading.textContent = "Feeling Creative Today!";
document.body.style.backgroundColor = "#F7C4D7";
