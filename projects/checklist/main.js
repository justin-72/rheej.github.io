let body = document.querySelector("body");
let greeting = document.querySelector(".greeting");
let date = document.querySelector(".date");
let timeLeft = document.querySelector(".timeleft");
let message = document.querySelector(".message");
let fill = document.querySelector(".fill");
let check1 = document.querySelector("#check1");
let check2 = document.querySelector("#check2");
let check3 = document.querySelector("#check3");

function updateClock() {
  let now = new Date();
  let hour = now.getHours();
  let hoursLeft = 23 - hour;
  let minutesLeft = 59 - now.getMinutes();

  if (hour < 12) {
    greeting.innerHTML = "Good morning!";
  } else if (hour < 18) {
    greeting.innerHTML = "Good afternoon!";
  } else {
    greeting.innerHTML = "Good evening!";
  }

  date.innerHTML = now.toDateString() + " - " + now.toLocaleTimeString();
  timeLeft.innerHTML = "Time left today: " + hoursLeft + "h " + minutesLeft + "m";
}

function updateMessage() {
  let doneCount = document.querySelectorAll(".done").length;

  fill.style.width = (doneCount / 3 * 100) + "%";

  if (doneCount === 3) {
    message.innerHTML = "Good Job!";
    body.style.backgroundColor = "#ffde3b";
  } else {
    message.innerHTML = doneCount + " of 3 done";
    body.style.backgroundColor = "#ede6d3";
  }
}

function toggleTask(event) {
  let row = event.target.parentElement;
  let input = row.querySelector("input");

  if (input.value === "") {
    return;
  }

  row.classList.toggle("done");
  updateMessage();
}

check1.addEventListener("click", toggleTask);
check2.addEventListener("click", toggleTask);
check3.addEventListener("click", toggleTask);

setInterval(updateClock, 1000);

updateClock();
updateMessage();
