// 메인 페이지와 설정 페이지가 함께 쓰는 타이머 시간 저장소
const STORAGE_KEY = "pomodoro.focusMinutes";
const DEFAULT_MINUTES = 25;
const MIN_MINUTES = 1;
const MAX_MINUTES = 60;

function isValidMinutes(minutes) {
  return (
    Number.isInteger(minutes) &&
    minutes >= MIN_MINUTES &&
    minutes <= MAX_MINUTES
  );
}

// 저장된 값이 없거나 잘못된 값이면 기본값을 돌려준다.
function loadMinutes() {
  const minutes = Number(localStorage.getItem(STORAGE_KEY));
  return isValidMinutes(minutes) ? minutes : DEFAULT_MINUTES;
}

function saveMinutes(minutes) {
  if (!isValidMinutes(minutes)) return;

  localStorage.setItem(STORAGE_KEY, String(minutes));
}
