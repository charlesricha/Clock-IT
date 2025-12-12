
const timeDisplay = document.getElementById("time-display");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");
const timerBtn = document.getElementById("timer-btn");

//Used the update time function so that we can be able to rerun the function after every 1000 milliseconds allowing time update every second

function updateTime(){
let today = new Date();
const time = today.getHours();
const minutes = today.getMinutes();
const seconds = today.getSeconds();
const date = today.getDate();
const month = today.getMonth();
const year = today.getFullYear();

// Implementing the 01, instead of 1 for single digits
const hh = String(time).padStart(2, "0");
const mm = String(minutes).padStart(2, "0");
const ss = String(seconds).padStart(2, "0");

timeDisplay.innerText = `${hh} : ${mm} : ${ss}`;
}

updateTime();

setInterval(updateTime, 1000);

function display(){
    const timerTime = 0;

    let hours= 0;
    let minutes= 0;
    let seconds= 0;

}