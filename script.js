// Click Counter – A button that increases a counter on each click

let count = 0;
let counts = document.getElementById("counts");

document.getElementById("btn").addEventListener("click", function () {
    count++;
    counts.textContent = count;
    // document.body.style.backgroundColor =
    //   "#" + Math.floor(Math.random() * 16777215).toString(16);
});

// Color Changer – Change the background color of the page by clicking a button.

let savedColor = localStorage.getItem("changeBG");
let projectBody = document.querySelector(".Project-2");

if (savedColor) {
    projectBody.style.backgroundColor = savedColor;
}

document.getElementById("bgbtn").addEventListener("click", function() {
    let randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
    projectBody.style.backgroundColor = randomColor;
    localStorage.setItem("changeBG", randomColor);
});

document.getElementById("refresh").addEventListener("click", function () { 
    projectBody.style.backgroundColor = "white";
    localStorage.removeItem("changeBG");
});

// Hide & Show Text – Create a button that hides and shows a paragraph.

const hideTxt = document.getElementById("text");
const hideBtn = document.getElementById("hidebtn");
text.style.display = "block";

hideBtn.addEventListener("click", function () {
    if (text.style.display === "block") {
 text.style.display = "none";
 hideBtn.textContent = "Show text!";
    } else {
 text.style.display = "block";
 hideBtn.textContent = "Hide text!"
    };
});

// Character Counter – Show the number of characters typed in a textarea.

const countChar = document.getElementById("countText");
const textArea = document.getElementById("textarea");

textArea.addEventListener("input", function () {
    countChar.textContent = textArea.value.length;
});

// Digital Clock – Display the current time that updates every second.

function digitalClock() {
    let now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    let timeString = `${hours}:${minutes}:${seconds}`;
    document.getElementById("clock").textContent = timeString;
}

setInterval(digitalClock, 1000);

digitalClock();

// Guess the Number Game – Generate a random number and let users guess it.

const random = Math.floor(Math.random() * 10);
const guessNumb = document.getElementById("guessNumb");
const guessBtn = document.getElementById("guessBtn");
const exact = document.getElementById("exact");
const notExact = document.getElementById("notExact");
const reguessBtn = document.getElementById("restart");

exact.style.display = "none";
notExact.style.display = "none";

guessBtn.addEventListener("click", function () {
    if (guessNumb.value == random) {
exact.style.display = "block";
    } else {
notExact.style.display = "block";
    }
});

reguessBtn.addEventListener("click", function () {
    guessNumb.value = "";
    exact.style.display = "none";
    notExact.style.display = "none";
});

// Create a button to switch between dark and light mode

let darkMode = localStorage.getItem("darkMode");

// Apply dark mode if it was enabled before
if (darkMode === "enabled") {
    document.body.classList.add("dark-mode");
}

// Get the button element
const toggleMode = document.getElementById("toggleMode");

// Add event listener to toggle dark mode
toggleMode.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode"); // Toggle the class

    // Save the dark mode state in local storage
    if (document.body.classList.contains("dark-mode")) {
 localStorage.setItem("darkMode", "enabled");
    } else {
 localStorage.setItem("darkMode", "disabled");
    }
});

// Show a new quote every time a button is clicked. 

const quoteBtn = document.getElementById("quoteBtn");
const genQuote = document.querySelectorAll("#genQuote p");

genQuote.forEach((quote) => {
    quote.style.display = "none";
});


let arr = [];
genQuote.forEach((quote) => {
    arr.push(quote);
});

// changing array from nodelist
arr = Array.from(genQuote);

quoteBtn.addEventListener("click", function () {
    arr.forEach((quote) => { 
 quote.style.display = "none"
    });
    const randomIdx = Math.floor(Math.random() * arr.length);
    arr[randomIdx].style.display = "block";
});

// Display images one by one with next/previous buttons.

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const img = document.querySelectorAll(".space-img img");

let array = Array.from(img);

let currentIndex = 0;

function updateImage() {
    array.forEach((image) => { 
 image.style.display = "none";
    });

    array[currentIndex].style.display = "block";
}

nextBtn.addEventListener("click", function () { 
    currentIndex = (currentIndex + 1) % array.length;
    updateImage();
});

prevBtn.addEventListener("click", function () { 
    currentIndex = (currentIndex - 1 + array.length) % array.length;
    updateImage();
});

updateImage();

// Stopwatch – Create a simple stopwatch with start, stop, and reset buttons.

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");
const clock2 = document.getElementById("clock2");

let i = 0;
let j = 0;
let k = 0;
let interval = null;

function updateStopwatch() {
    i++
    if (i === 60) {
 i = 0;
 j++;
    }
    if (j === 60) {
 j = 0;
 k++;
    }
    
    let timeString2 = `${k.toString().padStart(2,'0')}:${j.toString().padStart(2,'0')}:${i.toString().padStart(2,'0')}`
    clock2.textContent = timeString2;
}

startBtn.addEventListener("click", function () { 
    if (!interval) {
 interval = setInterval(updateStopwatch, 1000);
    }
});

stopBtn.addEventListener("click", function () { 
    clearInterval(interval);
    interval = null;
});

resetBtn.addEventListener("click", function () { 
    clearInterval(interval);
    interval = null;
    i = 0;
    j = 0;
    k = 0;
    clock2.textContent = "00:00:00";
});

// Random Dice Roller – Show a dice roll result (1-6) when a button is clicked

const rollBtn = document.getElementById("rollBtn");
const dice = Array.from(document.querySelectorAll(".dice h2"));

dice.forEach((diceRoll) => {
  diceRoll.style.display = "none";
});

let currentIdx = 0;

rollBtn.addEventListener("click", function () { 
    dice.forEach((diceRoll) => {
      diceRoll.style.display = "none";
    });

    currentIdx = Math.floor(Math.random() * dice.length);

    dice[currentIdx].style.display = "block";
});

// Let users add and remove tasks with local storage. 

// Selecting elements
const inputTask = document.getElementById("inputTask");
const addTaskBtn = document.getElementById("inputBtn");
const taskList = document.getElementById("allTask");
const removeTaskBtn = document.getElementById("removeTask");

// Load saved tasks when the page loads
document.addEventListener("DOMContentLoaded", loadTasks);

// Function to add a new task
function addTask() {
    let taskValue = inputTask.value.trim();
    if (taskValue === "") {
 alert("Please enter a task!");
 return;
    }

    // Create a new <li> element
    let newTask = document.createElement("li");
    newTask.innerHTML = `<input type="checkbox"> ${taskValue}`;
    taskList.appendChild(newTask);

    // Save task to localStorage
    saveTask(taskValue);

    // Show remove button
    removeTaskBtn.style.display = "block";

    // Clear input field
    inputTask.value = "";
}

// Function to save task in Local Storage
function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Function to remove completed tasks
function removeCompletedTasks() {
    let checkedTasks = document.querySelectorAll("#allTask li input:checked");

    checkedTasks.forEach(task => {
 let taskText = task.parentElement.textContent.trim();
 task.parentElement.remove(); // Remove task from UI
 deleteTask(taskText); // Remove task from localStorage
    });

    // Hide remove button if no tasks left
    if (taskList.querySelectorAll("li").length === 0) {
 removeTaskBtn.style.display = "none";
    }
}

// Function to load tasks from Local Storage
function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => {
 let newTask = document.createElement("li");
 newTask.innerHTML = `<input type="checkbox"> ${task}`;
 taskList.appendChild(newTask);
    });

    // Show remove button if tasks exist
    removeTaskBtn.style.display = tasks.length > 0 ? "block" : "none";
}

// Function to delete task from Local Storage
function deleteTask(taskToRemove) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(task => task !== taskToRemove);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Event listeners
addTaskBtn.addEventListener("click", addTask);
removeTaskBtn.addEventListener("click", removeCompletedTasks);


