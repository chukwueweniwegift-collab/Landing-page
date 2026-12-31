// Click Counter

let count = 0;

const display = document.getElementById("count");

const addButton = document.getElementById("increase");
const subtractButton = document.getElementById("decrease");
const resetButton = document.getElementById("reset");

console.log("Click Counter is ready!");


// Add Button
function addOne() {
    count++;
    display.textContent = count;
    console.log("Count increased:", count);
}

// Subtract Button
function subtractOne() {
    count--;
    display.textContent = count;
    console.log("Count decreased:", count);
}

// Reset Button
function resetCount() {
    count = 0;
    display.textContent = count;
    console.log("Counter reset:", count);
}

// Event Listeners
addButton.addEventListener("click", addOne);
subtractButton.addEventListener("click", subtractOne);
resetButton.addEventListener("click", resetCount);


// Live Name Preview
const nameInput =
  document.getElementById("nameInput");
const greeting =
  document.getElementById("greeting");

nameInput.addEventListener("input", function() {
  const name = nameInput.value;

  if (name === "") {
    greeting.textContent = "Your greeting will appear here.";
  } else {
    greeting.textContent = "Hello, " + name + "!";
  }

  console.log("Name entered:", name);
});


// Sign-up Form

const signupForm = document.getElementById("signupForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");

const message = document.getElementById("message");

signupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (fullName.value === "" || email.value === "") {
        message.textContent = "Please fill in all fields.";
        message.className = "error";
        console.log("Form submission failed.");
    } else {
        message.textContent = "Thank you! You signed up successfully.";
        message.className = "success";
        console.log("Form submitted successfully!");
        
        signupForm.reset();
    }

});

