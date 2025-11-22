/**
 * Main JavaScript file for Mini Tools Lab
 * Contains logic for individual tools.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Stopwatch if elements exist
    if (document.querySelector('.stopwatch-container')) {
        initStopwatch();
    }
});

/**
 * Stopwatch Tool Logic
 */
function initStopwatch() {
    let startTime = 0;
    let elapsedTime = 0;
    let timerInterval;
    let isRunning = false;

    const display = document.getElementById('display');
    const startBtn = document.getElementById('startBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const resetBtn = document.getElementById('resetBtn');

    // Function to format time as MM:SS.ms
    function formatTime(time) {
        let diff = time;
        let ms = Math.floor((diff % 1000) / 10); // Convert to 2 digits (00-99)
        let seconds = Math.floor((diff / 1000) % 60);
        let minutes = Math.floor((diff / (1000 * 60)) % 60);

        let formattedMM = minutes.toString().padStart(2, '0');
        let formattedSS = seconds.toString().padStart(2, '0');
        let formattedMS = ms.toString().padStart(2, '0');

        return `${formattedMM}:${formattedSS}.${formattedMS}`;
    }

    function updateDisplay() {
        const now = Date.now();
        const timeToDisplay = elapsedTime + (isRunning ? (now - startTime) : 0);
        display.textContent = formatTime(timeToDisplay);
    }

    function start() {
        if (!isRunning) {
            startTime = Date.now();
            timerInterval = setInterval(updateDisplay, 10); // Update every 10ms
            isRunning = true;
            
            startBtn.disabled = true;
            pauseBtn.disabled = false;
        }
    }

    function pause() {
        if (isRunning) {
            clearInterval(timerInterval);
            elapsedTime += Date.now() - startTime;
            isRunning = false;
            
            startBtn.disabled = false;
            pauseBtn.disabled = true;
            updateDisplay(); // Ensure display shows exact paused time
        }
    }

    function reset() {
        clearInterval(timerInterval);
        startTime = 0;
        elapsedTime = 0;
        isRunning = false;
        display.textContent = "00:00.00";
        
        startBtn.disabled = false;
        pauseBtn.disabled = true;
    }

    // Event Listeners
    startBtn.addEventListener('click', start);
    pauseBtn.addEventListener('click', pause);
    resetBtn.addEventListener('click', reset);

    // Initialize buttons state
    pauseBtn.disabled = true;
}

/**
 * Future tools initialization can be added here.
 * Example:
 * if (document.querySelector('.pomodoro-container')) {
 *     initPomodoro();
 * }
 */
