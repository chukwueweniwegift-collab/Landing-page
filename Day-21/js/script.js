// Arithmetic Operators

let a = 10;
let b = 5;

    console.log(a + b);
    console.log(a - b);
    console.log(a * b);
    console.log(a / b);
    console.log(a % b);

// Arithmetic Shortcuts

let number = 10;

number += 5;
   console.log(number);

number++;
  console.log(number);

// Comparison Operators

let x = 20;
let y = 10;

    console.log(x > y); 
    console.log(x < y);
    console.log(x === y);
    console.log(x !== y);
    console.log(x >= y);
    console.log(x <= y);

// If and Else Statements

let score = 75;

if (score >= 50) {
    console.log("You passed!");
} else {
    console.log("You failed!");
}

// Grade Checker

let marks = (Number(prompt("Enter your score"));
                    
if (marks >= 70) {
    console.log("Grade A");
} else if (marks >= 60) {
    console.log("Grade B");
} else if (marks >= 50) {
    console.log("Grade C");
} else if (marks >= 40) {
    console.log("Grade D");
} else {
    console.log("Grade F");
}

// Logical operators

let age = 20;
let hasID = true;

  console.log(age >= 18 && hasID);
  console.log(age >= 18 || hasID);
  console.log(!hasID);

// Voting Eligibility Checker

let voterAge = (Number(prompt("Enter your age"));

if (voterAge >= 18) {
   console.log("You are eligible to vote.");
}
else {
   console.log("You are not eligible to vote.");
}

// Simple Calculator 

let firstNumber = 20;
let secondNumber = 4;

console.log("Addition:", firstNumber + secondNumber);
console.log("Subtraction:", firstNumber - secondNumber);
console.log("Multiplication:", firstNumber * secondNumber);
console.log("Division:", firstNumber / secondNumber);

// Login check
let username = prompt("Username");
let password = prompt("Password");

if (username === "Gift" && password === "1234") {
  console.log("Login successful");
} else {
  console.log("Wrong username or password");
}

// Weekend check
let day = prompt("Enter a day");

if (day === "Saturday" || day === "Sunday") {
  console.log("It's the weekend");
} else {
  console.log("It's a weekday");
}
