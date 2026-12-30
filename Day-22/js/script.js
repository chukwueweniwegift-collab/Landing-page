// Day 22: Loops and Arrays

// Creating an array of five hobbies
const hobbies = ["Reading", "Coding", "Travelling", "Singing", "Writing"];

// Print the first hobby
console.log(hobbies[0]);

// Print the number of hobbies
console.log(hobbies.length);
// Changing the array

// Add a new hobby
hobbies.push("Swimming");
console.log("After adding:", [...hobbies]);

// Remove the last hobby
hobbies.pop();
console.log("After removing:", [...hobbies]);

// Change one hobby using its index
hobbies[1] = "Web Development";
console.log("After updating:", [...hobbies]);


// For loop: Print numbers 1 to 10

for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// Times table

let number = 9;

for (let i = 1; i <= 12; i++) {
    console.log(number + " x " + i + " = " + (number * i));
}

// Loop through every hobby

for (const hobby of hobbies) {
    console.log("I enjoy " + hobby);
}

// Countdown using while loop

let countdown = 5;

while (countdown > 0) {
    console.log(countdown);
    countdown--;
}

console.log("Go!");

// Adding numbers in an array 

const numbers = [10, 20, 30, 40, 50];

let total = 0;

for (const number of numbers) {
    total += number;
}

console.log("Numbers:", numbers);
console.log("Total Sum:", total);

// Finding the largest score
const scores = [65, 80, 92, 74, 88];
let largest = scores[0];

for (const score of scores) {
  if (score > largest) {
    largest = score;
  }
}

console.log("Scores:", scores);
console.log("Largest Score:", largest);
