// ---------------------------
// Part 1: Variable Declarations and Conditionals
// ---------------------------

let userName = "Guest";
let userLoggedIn = false;

if (!userLoggedIn) {
  console.log("User not logged in. Welcome, Guest!");
} else {
  console.log(`Welcome back, ${userName}!`);
}

// ---------------------------
// Part 2: Custom Functions
// ---------------------------

// Function 1: Greet user
function greetUser(name) {
  return `Hello, ${name}!`;
}

// Function 2: Generate a list of items
function generateListItems(count) {
  const items = [];
  for (let i = 1; i <= count; i++) {
    items.push(`Item ${i}`);
  }
  return items;
}

// ---------------------------
// Part 3: Loop Examples
// ---------------------------

// Loop Example 1: For loop to log numbers
console.log("For loop:");
for (let i = 0; i < 5; i++) {
  console.log("Number:", i);
}

// Loop Example 2: While loop to count down
console.log("While loop:");
let counter = 3;
while (counter > 0) {
  console.log("Countdown:", counter);
  counter--;
}

// ---------------------------
// Part 4: DOM Interactions
// ---------------------------

const title = document.getElementById("main-title");           // DOM Interaction 1
const message = document.getElementById("message");             // DOM Interaction 2
const button = document.getElementById("actionBtn");
const itemList = document.getElementById("itemList");           // DOM Interaction 3

button.addEventListener("click", () => {
  // Change text
  message.textContent = greetUser(userName);

  // Generate and display list items
  const items = generateListItems(5);
  itemList.innerHTML = ""; // Clear list
  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    itemList.appendChild(li);
  });

  // Update title color
  title.style.color = "green";
});
