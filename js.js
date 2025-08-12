// Default timer values
let hours = 24, minutes = 0, seconds = 0;
let timerInterval = null;
const display = document.querySelector('.timer-card h1');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');

// Format time as HH:MM:SS
function formatTime(h, m, s) {
  return [
    h.toString().padStart(2, '0'),
    m.toString().padStart(2, '0'),
    s.toString().padStart(2, '0')
  ].join(':');
}

// Update display
function updateDisplay() {
  display.textContent = formatTime(hours, minutes, seconds);
}

// Countdown logic
function tick() {
  if (hours === 0 && minutes === 0 && seconds === 0) {
    clearInterval(timerInterval);
    timerInterval = null;
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    display.style.color = '#d9534f'; // Red when done
    return;
  }
  if (seconds > 0) {
    seconds--;
  } else if (minutes > 0) {
    minutes--;
    seconds = 59;
  } else if (hours > 0) {
    hours--;
    minutes = 59;
    seconds = 59;
  }
  updateDisplay();
}

// Event listeners
startBtn.onclick = function() {
  if (!timerInterval) {
    timerInterval = setInterval(tick, 1000);
    startBtn.disabled = true;
    pauseBtn.disabled = false;
    display.style.color = '#0889b2'; // reset color
  }
};

pauseBtn.onclick = function() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    startBtn.disabled = false;
    pauseBtn.disabled = true;
  }
};

resetBtn.onclick = function() {
  clearInterval(timerInterval);
  timerInterval = null;
  hours = 24; minutes = 0; seconds = 0;
  updateDisplay();
  startBtn.disabled = false;
  pauseBtn.disabled = true;
  display.style.color = '#0889b2';
};

// Initial state
updateDisplay();
pauseBtn.disabled = true;
