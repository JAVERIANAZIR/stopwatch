const display = document.getElementById('display');
const startPauseBtn = document.getElementById('startPauseBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');
const lapsList = document.getElementById('laps');
const statusBadge = document.getElementById('statusBadge');
const lapCount = document.getElementById('lapCount');

let startTime = 0;
let elapsedTime = 0;
let timerId = null;
let isRunning = false;
let lapCounter = 0;
let lastLapTime = 0;

function formatTime(milliseconds) {
  const totalMilliseconds = Math.floor(milliseconds);
  const hours = String(Math.floor(totalMilliseconds / 3600000)).padStart(2, '0');
  const minutes = String(Math.floor((totalMilliseconds % 3600000) / 60000)).padStart(2, '0');
  const seconds = String(Math.floor((totalMilliseconds % 60000) / 1000)).padStart(2, '0');
  const centiseconds = String(Math.floor((totalMilliseconds % 1000) / 10)).padStart(2, '0');

  return `${hours}:${minutes}:${seconds}.${centiseconds}`;
}

function updateDisplay() {
  display.textContent = formatTime(elapsedTime);
}

function updateStatus(text, active = false) {
  statusBadge.textContent = text;
  statusBadge.style.color = active ? 'var(--success)' : 'var(--muted)';
}

function tick() {
  elapsedTime = Date.now() - startTime;
  updateDisplay();
}

function startTimer() {
  if (isRunning) return;

  startTime = Date.now() - elapsedTime;
  isRunning = true;
  startPauseBtn.textContent = 'Pause';
  updateStatus('Running', true);
  timerId = setInterval(tick, 10);
}

function pauseTimer() {
  if (!isRunning) return;

  clearInterval(timerId);
  elapsedTime = Date.now() - startTime;
  isRunning = false;
  startPauseBtn.textContent = 'Resume';
  updateStatus('Paused');
  updateDisplay();
}

function addLap() {
  if (!isRunning) return;

  lapCounter += 1;
  const lapElapsed = elapsedTime;
  const lapDifference = lapCounter === 1 ? lapElapsed : lapElapsed - lastLapTime;

  const item = document.createElement('li');
  item.innerHTML = `<strong>Lap ${lapCounter}</strong><span>${formatTime(lapDifference)} · ${formatTime(lapElapsed)}</span>`;
  lapsList.prepend(item);

  lastLapTime = lapElapsed;
  lapCount.textContent = String(lapCounter);
}

function resetTimer() {
  clearInterval(timerId);
  elapsedTime = 0;
  isRunning = false;
  lapCounter = 0;
  lastLapTime = 0;
  startPauseBtn.textContent = 'Start';
  lapCount.textContent = '0';
  lapsList.innerHTML = '';
  updateStatus('Ready');
  updateDisplay();
}

startPauseBtn.addEventListener('click', () => {
  if (isRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
});

lapBtn.addEventListener('click', addLap);
resetBtn.addEventListener('click', resetTimer);

updateDisplay();
updateStatus('Ready');
