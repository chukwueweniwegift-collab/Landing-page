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
console.log(sum);

// Discount calculator

function calculateDiscount(price, discount) {
    return price - (price * discount / 100);
}

const finalPrice = calculateDiscount(10000, 20);

console.log(finalPrice);

// Check age function 
function isAdult(age) {
  return age >= 18;
}

console.log(isAdult(20));
console.log(isAdult(15));

// Arrow function

const multiply = (a, b) => {
    return a * b;
};

console.log(multiply(5, 4));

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
