const timerEl = document.querySelector("#timer");
const startBtn = document.querySelector("#start");
const stopBtn = document.querySelector("#stop");
const resetBtn = document.querySelector("#reset");

let duration = loadMinutes() * 60 * 1000; // 설정 시간(ms)
let remaining = duration; // 남은 시간(ms)
let endTime = 0; // 타이머가 끝나는 시각
let intervalId = null; // null이면 정지 상태

function render() {
  const totalSeconds = Math.ceil(remaining / 1000);
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  timerEl.textContent = `${minutes}:${seconds}`;
}

// 호출 횟수를 세지 않고 종료 시각과의 차이로 계산해서,
// 백그라운드 탭에서 interval이 늦게 실행되어도 시간이 밀리지 않는다.
function tick() {
  remaining = Math.max(0, endTime - Date.now());
  render();
  if (remaining === 0) {
    clearTimer();
  }
}

function clearTimer() {
  clearInterval(intervalId);
  intervalId = null;
}

function start() {
  if (intervalId !== null) return;
  if (remaining === 0) remaining = duration;
  endTime = Date.now() + remaining;
  intervalId = setInterval(tick, 200);
  render();
}

function stop() {
  if (intervalId === null) return;
  tick();
  clearTimer();
}

function reset() {
  clearTimer();
  remaining = duration;
  render();
}

// 설정 시간이 바뀐 경우에만 타이머를 새 시간으로 초기화한다.
function applyDuration() {
  const next = loadMinutes() * 60 * 1000;
  if (next === duration) return;
  duration = next;
  reset();
}

const clockEl = document.querySelector("#clock");

function renderClock() {
  clockEl.textContent = new Date().toLocaleTimeString("ko-KR");
}

startBtn.addEventListener("click", start);
stopBtn.addEventListener("click", stop);
resetBtn.addEventListener("click", reset);

// 다른 탭에서 저장한 경우
window.addEventListener("storage", applyDuration);
// 브라우저 뒤로 가기로 이전 화면이 그대로 복원된 경우
window.addEventListener("pageshow", applyDuration);

render();
renderClock();
setInterval(renderClock, 200);
