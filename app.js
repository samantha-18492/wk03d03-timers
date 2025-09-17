//TASK1
//as a user, which i click a button, a message should display for 5 seconds to confirm the action occurred before disappearing again

// 1. bring in elements
const button = document.getElementById("button");
const message = document.getElementById("message");

//2. write function that shows message by changing the style
function showMessage() {
  message.style.display = "block";
}

//3. create event listener for click event
button.addEventListener("click", showMessage);

//4. setTimeout so the message goes back to being hidden after 5 seconds
setTimeout(function () {
  message.style.display = "none";
}, 5000);

//TASK 2
//as a user, i want to click a button to start a timer, like a stopwatch. Pressing the button again to stop the timer

//1. bring in elements
const timerButton = document.getElementById("timerButton");
const timerDisplay = document.getElementById("timerDisplay");

let timer = null;
let seconds = 0;
let running = false;

//2. write a function that starts and stops a timer using an if statement and the setInterval and clearInterval method
function toggleTimer() {
  if (!running) {
    //start the timer
    running = true; // change value to true
    timerButton.textContent = "Stop"; // change button text
    timer = setInterval(() => {
      seconds++;
      timerDisplay.textContent = `${seconds} seconds`;
    }, 1000); //increment timer every second
  } else {
    //stop the timer
    running = false; // change value to false
    timerButton.textContent = "Start"; // change button text
    clearInterval(timer); //stop timer from counting
  }
}

//3. create event listener for click event to start/stop timer
timerButton.addEventListener("click", toggleTimer);

//TASK 3
// as a user, i want to have a reset button to resets my timer

//1. bring in the elements
const resetButton = document.getElementById("resetButton");

//2. create a function that clears the timer and resets everything to 0
function resetTimer() {
  clearInterval(timer);
  running = false;
  seconds = 0;
  timerDisplay.textContent = "0 seconds";
  timerButton.textContent = "Start";
}

//3. create event listener for click event to clear timer
resetButton.addEventListener("click", resetTimer);
