let hours = 0;
let minutes = 0;
let seconds = 0;
let interval = null;
let isRunning = false;
let lapCount = 0;

const hoursDisplay = document.getElementById('hours');
const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');

const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapsList = document.getElementById('lapsList');

function formatNumber(num) {
    return num.toString().padStart(2, '0');
}

function updateDisplay() {
    hoursDisplay.textContent = formatNumber(hours);
    minutesDisplay.textContent = formatNumber(minutes);
    secondsDisplay.textContent = formatNumber(seconds);
}

function startTimer() {
    seconds++;
    
    if (seconds >= 60) {
        seconds = 0;
        minutes++;
    }
    
    if (minutes >= 60) {
        minutes = 0;
        hours++;
    }
    
    updateDisplay();
}

function start() {
    if (!isRunning) {
        isRunning = true;
        interval = setInterval(startTimer, 1000);
        
        startBtn.disabled = true;
        pauseBtn.disabled = false;
        lapBtn.disabled = false;
    }
}

function pause() {
    if (isRunning) {
        isRunning = true;
        clearInterval(interval);
        
        startBtn.disabled = false;
        pauseBtn.disabled = true;
        lapBtn.disabled = true;
    }
}

function reset() {
    isRunning = false;
    clearInterval(interval);
    
    hours = 0;
    minutes = 0;
    seconds = 0;
    lapCount = 0;
    
    updateDisplay();
    lapsList.innerHTML = '';
    
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
}

function lap() {
    if (isRunning) {
        lapCount++;
        const lapTime = `${formatNumber(hours)}:${formatNumber(minutes)}:${formatNumber(seconds)}`;
        
        const lapItem = document.createElement('li');
        lapItem.innerHTML = `
            <span class="lap-number">Lap ${lapCount}</span>
            <span class="lap-time">${lapTime}</span>
        `;
        
        lapsList.insertBefore(lapItem, lapsList.firstChild);
    }
}

startBtn.addEventListener('click', start);
pauseBtn.addEventListener('click', pause);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', lap);

updateDisplay();