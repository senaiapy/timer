const { ipcRenderer } = require('electron');

// Basic timer logic
let timeLeft = 25 * 60; // 25 minutes in seconds
let timerId = null;
let isRunning = false;

const timerDisplay = document.getElementById('timer');
const toggleBtn = document.getElementById('toggleBtn');
const resetBtn = document.getElementById('resetBtn');
const closeBtn = document.getElementById('closeBtn');

closeBtn.addEventListener('click', () => {
    ipcRenderer.send('quit-app');
});

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startTimer() {
    if (isRunning) return;
    
    isRunning = true;
    toggleBtn.textContent = '⏸'; // Pause icon
    
    timerId = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateDisplay();
        } else {
            pauseTimer();
            // Optional: Notification or sound when done
        }
    }, 1000);
}

function pauseTimer() {
    isRunning = false;
    toggleBtn.textContent = '▶'; // Play icon
    clearInterval(timerId);
    timerId = null;
}

function resetTimer() {
    pauseTimer();
    timeLeft = 25 * 60;
    updateDisplay();
}

toggleBtn.addEventListener('click', () => {
    if (isRunning) {
        pauseTimer();
    } else {
        startTimer();
    }
});

resetBtn.addEventListener('click', resetTimer);

// Initialize display
updateDisplay();
