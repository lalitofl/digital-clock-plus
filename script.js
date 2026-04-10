// ================
//   RELOJ DIGITAL
// ================

let is24HourFormat = true;

// Cargar preferencias
if (localStorage.getItem("format")) {
    is24HourFormat = localStorage.getItem("format") === "24";
}

if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
}

function updateClock() {
    const now = new Date();

    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const dayOfWeek = now.getDay();

    const hourElement = document.querySelector('.hour');
    const minElement = document.querySelector('.min');
    const secElement = document.querySelector('.sec');
    const dateElement = document.querySelector('.date');

    // 👉 Formato 12h / 24h
    if (!is24HourFormat) {
        hours = hours % 12 || 12;
    }

    hourElement.textContent = (hours < 10 ? '0' : '') + hours;
    minElement.textContent = (minutes < 10 ? '0' : '') + minutes;
    secElement.textContent = (seconds < 10 ? '0' : '') + seconds;

    dateElement.textContent = now.toLocaleDateString();

    // Día activo
    const days = document.querySelectorAll('.week div');
    days.forEach((day, index) => {
        day.classList.remove('active');
        if (index === dayOfWeek) {
            day.classList.add('active');
        }
    });
}

// Botón formato
document.getElementById("toggleFormat").addEventListener("click", () => {
    is24HourFormat = !is24HourFormat;
    localStorage.setItem("format", is24HourFormat ? "24" : "12");
    updateClock();
});

// Botón tema
document.getElementById("toggleTheme").addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");
    localStorage.setItem("theme", isLight ? "light" : "dark");
});

setInterval(updateClock, 1000);
updateClock();


// ====================
//    TEMPORIZADOR
// ====================

let timerInterval;
let totalSeconds = 0;
let isPaused = false;

const timerDisplay = document.getElementById("timerDisplay");
const minInput = document.getElementById("minInput");
const secInput = document.getElementById("secInput");

document.getElementById("startTimer").addEventListener("click", () => {
    if (!isPaused) {
        const minutes = parseInt(minInput.value) || 0;
        const seconds = parseInt(secInput.value) || 0;
        totalSeconds = minutes * 60 + seconds;
    }

    if (totalSeconds <= 0) return;

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        if (totalSeconds <= 0) {
            clearInterval(timerInterval);
            timerDisplay.textContent = "00:00";
            alert("⏳ ¡Tiempo finalizado!");
            return;
        }

        totalSeconds--;

        const m = Math.floor(totalSeconds / 60);
        const s = totalSeconds % 60;

        timerDisplay.textContent =
            (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;

    }, 1000);

    isPaused = false;
});

document.getElementById("pauseTimer").addEventListener("click", () => {
    clearInterval(timerInterval);
    isPaused = true;
});

document.getElementById("resetTimer").addEventListener("click", () => {
    clearInterval(timerInterval);
    totalSeconds = 0;
    isPaused = false;
    timerDisplay.textContent = "00:00";
    minInput.value = "";
    secInput.value = "";
});


