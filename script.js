const timerDisplay = document.getElementById("timer");
const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const resetButton = document.getElementById("reset");

let focusMinutes = loadMinutes();
let remainingMs = focusMinutes * 60 * 1000;
let endTime = 0;
let intervalId = null;

function render() {
  const totalSeconds = Math.ceil(remainingMs / 1000);
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  timerDisplay.textContent = `${minutes}:${seconds}`;
}

// 종료 예정 시각을 기준으로 계산해서, 탭이 백그라운드에 있어도 시간이 밀리지 않게 한다.
function tick() {
  remainingMs = Math.max(0, endTime - Date.now());
  render();

  if (remainingMs === 0) {
    clearTimer();
  }
}

function clearTimer() {
  clearInterval(intervalId);
  intervalId = null;
}

function startTimer() {
  // 이미 실행 중이거나 시간이 다 된 경우에는 무시한다.
  if (intervalId !== null || remainingMs === 0) return;

  endTime = Date.now() + remainingMs;
  intervalId = setInterval(tick, 200);
}

function stopTimer() {
  if (intervalId === null) return;

  tick();
  clearTimer();
}

function resetTimer() {
  clearTimer();
  remainingMs = focusMinutes * 60 * 1000;
  render();
}

// 설정 시간이 바뀐 경우에만 타이머를 새 시간으로 초기화한다.
function applySetting() {
  const minutes = loadMinutes();
  if (minutes === focusMinutes) return;

  focusMinutes = minutes;
  resetTimer();
}

startButton.addEventListener("click", startTimer);
stopButton.addEventListener("click", stopTimer);
resetButton.addEventListener("click", resetTimer);
// 다른 탭에서 저장했거나, 뒤로 가기로 돌아온 경우에도 바로 반영한다.
window.addEventListener("storage", applySetting);
window.addEventListener("pageshow", applySetting);

render();
