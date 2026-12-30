// Day 23: Functions 

// Creating a greeting function 
function greet(name) {
  console.log("Hello, " + name + "!");
}

// Calling the function
greet("Gift");
greet("Jaymz");

// Addition function 

function add(a, b) {
  return a + b;
}

// Store the result in a variable 
const sum = add(10, 5);

// Print the result
console.log("Addition: " + sum);

// Discount calculator

function calculateDiscount(price, discount) {
    return price - (price * discount / 100);
}

const originalPrice = 10000;
const discount = 20;
const finalPrice = calculateDiscount(originalPrice, discount);

console.log("Original Price: ₦" + originalPrice);
console.log("Discount: " + discount + "%");
console.log("Final Price: ₦" + finalPrice);


// Adult checking function

function isAdult(age) {
    return age >= 18;
}

const age = Number(prompt("How old are you?"));

console.log(isAdult(age));

if (isAdult(age)) {
    console.log("You are an adult.");
} else {
    console.log("You are not an adult.");
}

// Arrow function

const multiply = (a, b) => {
    return a * b;
};

console.log("Multiplication: " + multiply(5, 4));

// Default parameters

function welcome(name = "Guest") {
    console.log("Welcome, " + name + "!");
}

welcome("Jaymz");
welcome();

// Function scope

function myFunction() {
  let message = "I'm learning JavaScript!";
  console.log(message);
}

myFunction();
