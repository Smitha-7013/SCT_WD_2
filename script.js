let minutes = 0;
let seconds = 0;
let milliseconds = 0;

let timer = null;

const minutesDisplay =
document.getElementById("minutes");

const secondsDisplay =
document.getElementById("seconds");

const millisecondsDisplay =
document.getElementById("milliseconds");

const startBtn =
document.getElementById("startBtn");

const pauseBtn =
document.getElementById("pauseBtn");

const resetBtn =
document.getElementById("resetBtn");

const lapBtn =
document.getElementById("lapBtn");

const lapList =
document.getElementById("lapList");

/* Start */

startBtn.addEventListener("click", () => {

    if(timer !== null) return;

    timer = setInterval(runStopwatch, 10);

});

/* Pause */

pauseBtn.addEventListener("click", () => {

    clearInterval(timer);

    timer = null;

});

/* Reset */

resetBtn.addEventListener("click", () => {

    clearInterval(timer);

    timer = null;

    minutes = 0;
    seconds = 0;
    milliseconds = 0;

    updateDisplay();

    lapList.innerHTML = "";

});

/* Lap */

lapBtn.addEventListener("click", () => {

    if(timer === null) return;

    const lapTime =
    `${formatTime(minutes)} :
     ${formatTime(seconds)} :
     ${formatTime(milliseconds)}`;

    const li = document.createElement("li");

    li.textContent =
    `Lap ${lapList.children.length + 1} → ${lapTime}`;

    lapList.prepend(li);

});

/* Stopwatch */

function runStopwatch(){

    milliseconds++;

    if(milliseconds == 100){

        milliseconds = 0;

        seconds++;
    }

    if(seconds == 60){

        seconds = 0;

        minutes++;
    }

    updateDisplay();
}

/* Update Display */

function updateDisplay(){

    minutesDisplay.textContent =
    formatTime(minutes);

    secondsDisplay.textContent =
    formatTime(seconds);

    millisecondsDisplay.textContent =
    formatTime(milliseconds);
}

/* Format */

function formatTime(time){

    return time < 10 ? `0${time}` : time;
}