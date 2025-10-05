// Initialize time variables
let hours = 0;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let intervalId = null;
let isRunning = false;
let lapCounter = 1;

// Get DOM elements
const display = document.getElementById('display');
const millisecondsDisplay = document.getElementById('milliseconds');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapList = document.getElementById('lapList');
const lapTitle = document.getElementById('lapTitle');

// Function to format time 
function pad(num) {
    return num < 10 ? '0' + num : num;
}

// 
function padMilliseconds(num) {
    if (num < 10) return '00' + num;
    if (num < 100) return '0' + num;
    return num;
}

// Function to update the display
function updateDisplay() {
    display.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
    millisecondsDisplay.textContent = `.${padMilliseconds(milliseconds)}`;
}

// Function to increment time
function incrementTime() {
    milliseconds += 10; // Increment by 10ms for smoother display

    if (milliseconds >= 1000) {
        milliseconds = 0;
        seconds++;

        if (seconds >= 60) {
            seconds = 0;
            minutes++;

            if (minutes >= 60) {
                minutes = 0;
                hours++;
            }
        }
    }

    updateDisplay();
}

// Start button functionality
startBtn.addEventListener('click', function() {
    // Prevent multiple timers from starting
    if (!isRunning) {
        isRunning = true;
        // Use setInterval to call incrementTime every 10ms
        intervalId = setInterval(incrementTime, 10);
        startBtn.disabled = true;
        stopBtn.disabled = false;
        lapBtn.disabled = false;
    }
});

// Stop button functionality
stopBtn.addEventListener('click', function() {
    if (isRunning) {
        // Use clearInterval to pause the timer
        clearInterval(intervalId);
        isRunning = false;
        startBtn.disabled = false;
        stopBtn.disabled = true;
    }
});

// Reset button functionality
resetBtn.addEventListener('click', function() {
    // Stop the timer
    clearInterval(intervalId);
    isRunning = false;

    // Reset all time variables to zero
    hours = 0;
    minutes = 0;
    seconds = 0;
    milliseconds = 0;

    // Update display to show 00:00:00
    updateDisplay();

    // Reset buttons state
    startBtn.disabled = false;
    stopBtn.disabled = true;
    lapBtn.disabled = true;

    // Clear lap times
    lapList.innerHTML = '';
    lapTitle.style.display = 'none';
    lapCounter = 1;
});

// Lap button functionality 
lapBtn.addEventListener('click', function() {
    if (isRunning) {
        // Create lap time entry
        const lapTime = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${padMilliseconds(milliseconds)}`;
        const lapItem = document.createElement('div');
        lapItem.className = 'lap-item';
        lapItem.innerHTML = `
            <span>Lap ${lapCounter}</span>
            <span>${lapTime}</span>
        `;
        
        // Add to lap list 
        lapList.insertBefore(lapItem, lapList.firstChild);
        
        // Show lap title
        lapTitle.style.display = 'block';
        
        lapCounter++;
    }
});

// Initialize button states
stopBtn.disabled = true;
lapBtn.disabled = true;