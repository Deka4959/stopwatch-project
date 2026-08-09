const diplayTime = document.getElementById("diplayTime");

let hours = 0;
let minutes = 0;
let seconds = 0;

let timer;

function watchStart() {
    timer = setInterval(() => {

        seconds++;

        if (seconds == 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes == 60) {
            minutes = 0;
            hours++;
        }

        diplayTime.textContent =
            `${hours}:${minutes}:${seconds}`;

    }, 1000);
}

function stop() {
    clearInterval(timer);
    timer = null;
}

function resset() {
    clearInterval(timer);
    timer = null;

    hours = 0;
    minutes = 0;
    seconds = 0;

    diplayTime.textContent = "0:0:0";
}